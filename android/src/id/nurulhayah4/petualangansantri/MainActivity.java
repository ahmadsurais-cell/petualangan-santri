package id.nurulhayah4.petualangansantri;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.widget.Toast;
import java.io.OutputStream;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;
    private String isiBerkas;
    private static final int SIMPAN = 77;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(13, 27, 18));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // simpanan permainan
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);                    // ukuran huruf HP tidak merusak tata letak
        s.setSupportZoom(false);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient());
        // unduh rekap Excel dari panel guru: pilih tempat simpan lewat jendela Android
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void simpan(final String nama, final String isi) {
                runOnUiThread(new Runnable() { @Override public void run() {
                    isiBerkas = isi;
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE); i.setType("text/csv"); i.putExtra(Intent.EXTRA_TITLE, nama);
                    try { startActivityForResult(i, SIMPAN); } catch (Exception e) { Toast.makeText(MainActivity.this, "HP ini tidak bisa menyimpan berkas", Toast.LENGTH_LONG).show(); }
                } });
            }
        }, "AndroidFile");
        setContentView(web, new ViewGroup.LayoutParams(-1, -1));
        layarPenuh();
        web.loadUrl("file:///android_asset/index.html");
    }

    private void layarPenuh() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) layarPenuh(); }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != SIMPAN || isiBerkas == null) return;
        String isi = isiBerkas; isiBerkas = null;
        if (res != RESULT_OK || data == null || data.getData() == null) return;
        try {
            Uri u = data.getData(); OutputStream os = getContentResolver().openOutputStream(u);
            os.write(new byte[] { (byte) 0xEF, (byte) 0xBB, (byte) 0xBF }); os.write(isi.getBytes("UTF-8")); os.close();
            Toast.makeText(this, "Rekap tersimpan. Buka dengan Excel atau Google Sheets.", Toast.LENGTH_LONG).show();
        } catch (Exception e) { Toast.makeText(this, "Gagal menyimpan berkas", Toast.LENGTH_LONG).show(); }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.__androidBack?window.__androidBack():'keluar'", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) { if (v == null || v.contains("keluar")) finish(); }
        });
    }

    @Override protected void onPause() {
        web.evaluateJavascript("window.__androidPause&&window.__androidPause()", null);
        web.onPause();
        super.onPause();
    }

    @Override protected void onResume() { super.onResume(); web.onResume(); layarPenuh(); }

    @Override protected void onDestroy() {
        ((ViewGroup) web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
