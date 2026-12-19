#!/usr/bin/env python3
"""Aturan server SantriQuest v8.0 (dibangun dari aturan v6/v7). Pakai: python3 rules80.py lama.json baru.json"""
import json, sys
R = json.load(open(sys.argv[1], encoding='utf8'))
r = R['rules']
PR = "root.child('peran').child(auth.uid).val()"
STAFF = f"({PR} === 'guru' || {PR} === 'mudir' || {PR} === 'admin')"
ADM = f"({PR} === 'mudir' || {PR} === 'admin')"
s = json.dumps(R)
s = s.replace("root.child('peran').child(auth.uid).val() === 'mudir'", ADM)
s = s.replace("root.child('peran').child($uid).val() === 'mudir'", "root.child('peran').child($uid).val() === 'mudir' || root.child('peran').child($uid).val() === 'admin'")
R = json.loads(s); r = R['rules']
ru = r['ruang']
ru['.read'] = f"auth != null && {ADM}"
K = ru['$kode']
K['.write'] = f"auth != null && !newData.exists() && {ADM}"
BLOK = "!root.child('ruang').child($kode).child('blok').child(auth.uid).exists()"
pm = K['pemain']['$uid']
pm['.write'] = f"auth != null && ((auth.uid === $uid && {BLOK}) || (!newData.exists() && (data.child('t').val() < now - 60000 || {STAFF})))"
pm['x']['.validate'] = "newData.isNumber() && newData.val() >= 0 && newData.val() < 200"
pm['y']['.validate'] = "newData.isNumber() && newData.val() >= 0 && newData.val() < 200"
pm['r'] = {".validate": f"newData.isString() && newData.val() === {PR}"}
ob = K['obrolan']['$id']
ob['.write'] = f"auth != null && ((!data.exists() && newData.child('u').val() === auth.uid && {BLOK}) || (!newData.exists() && (data.child('t').val() < now - 120000 || {STAFF})))"
str_ = lambda a, b: {".validate": f"newData.isString() && newData.val().length >= {a} && newData.val().length <= {b}"}
K['blok'] = {"$uid": {".write": f"auth != null && {STAFF}", ".validate": "newData.isBoolean()"}}
K['umum'] = {"$id": {
    ".write": f"auth != null && ((!data.exists() && {STAFF} && newData.child('u').val() === auth.uid) || (!newData.exists() && ({STAFF} || data.child('t').val() < now - 600000)))",
    ".validate": "newData.hasChildren(['u', 'n', 'm', 't'])",
    "u": {".validate": "newData.isString()"}, "n": str_(1, 30), "m": str_(1, 140), "t": {".validate": "newData.val() === now"},
    "mp": str_(1, 20), "x": {".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() < 200"}, "y": {".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() < 200"},
    "$lain": {".validate": False}}}
K['hadiah'] = {"$ke": {"$id": {
    ".write": f"auth != null && ((!data.exists() && {STAFF}) || (!newData.exists() && (auth.uid === $ke || {STAFF})))",
    ".validate": "newData.hasChildren(['p', 'n', 't'])",
    "p": {".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 100"}, "n": str_(1, 24), "m": str_(0, 80), "t": {".validate": "newData.val() === now"},
    "$lain": {".validate": False}}}}
K['kuis'] = {
    ".write": f"auth != null && {STAFF}",
    ".validate": "newData.hasChildren(['id', 'q', 'o', 'a', 'n', 't'])",
    "id": str_(4, 24), "q": str_(1, 160), "n": str_(1, 24), "t": {".validate": "newData.val() === now"},
    "a": {".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 3"},
    "o": {"$j": {".validate": "$j.matches(/^[0-3]$/) && newData.isString() && newData.val().length >= 1 && newData.val().length <= 60"}},
    "$lain": {".validate": False}}
K['jawab'] = {
    ".write": f"auth != null && !newData.exists() && {STAFF}",
    "$k": {".write": f"auth != null && !newData.exists() && {STAFF}", "$uid": {
        ".write": "auth != null && auth.uid === $uid && !data.exists() && root.child('ruang').child($kode).child('kuis').child('id').val() === $k",
        ".validate": "newData.hasChildren(['n', 'b', 't'])",
        "n": str_(1, 14), "b": {".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 3"}, "t": {".validate": "newData.val() === now"},
        "$lain": {".validate": False}}}}
# peran: Mudir 'Am & Admin mengatur peran akun lain dari Panel Admin
r['peran'] = {".read": f"auth != null && {ADM}", "$uid": {
    ".read": f"auth != null && (auth.uid === $uid || {ADM})",
    ".write": f"auth != null && auth.uid !== $uid && {ADM}",
    ".validate": "newData.val() === 'guru' || newData.val() === 'mudir' || newData.val() === 'admin'"}}
r['daftar'] = {".read": f"auth != null && {ADM}", "$uid": {
    ".write": f"auth != null && ((auth.uid === $uid && auth.token.firebase.sign_in_provider === 'password') || (!newData.exists() && {ADM}))",
    ".validate": "newData.hasChildren(['e', 't'])", "e": str_(0, 80), "t": {".validate": "newData.val() === now"}, "$lain": {".validate": False}}}
r['info'] = {".read": "auth != null", ".write": f"auth != null && {ADM}",
    ".validate": "newData.hasChildren(['m', 'a', 't'])", "m": str_(1, 200), "oleh": str_(0, 40), "a": {".validate": "newData.isBoolean()"}, "t": {".validate": "newData.isNumber()"}, "$lain": {".validate": False}}
r['setelan'] = {".read": "auth != null", ".write": f"auth != null && {ADM}",
    "lobi": {".validate": "newData.isString() && newData.val().matches(/^[A-Z0-9]{4,8}$/)"}, "bareng": {".validate": "newData.isBoolean()"}, "$lain": {".validate": False}}
r['murid']['.read'] = f"auth != null && {STAFF}"
r['selesai']['.read'] = f"auth != null && {STAFF}"
r['guru']['$uid']['.write'] = f"auth != null && auth.uid === $uid && {STAFF}"
json.dump(R, open(sys.argv[2], 'w', encoding='utf8'), indent=2, ensure_ascii=False)
print('ok')
