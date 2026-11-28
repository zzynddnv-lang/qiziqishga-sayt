# CS2 Skin Upgrade Simulator ⚡

Virtual CS2 Skin Upgrader & Case Opening Simulator.

---

## 🚀 Render.com da Ishga Tushirish (2 xil usul)

### 1-usul: Web Service (Python orqali)
1. **[render.com](https://render.com)** ga kiring va GitHub orqali ro'yxatdan o'ting.
2. **"New +" -> "Web Service"** tugmasini bosing.
3. Ushbu GitHub repozitoriyangizni (`qiziqishga-sayt`) tanlang.
4. Quyidagi sozlamalarni kiriting:
   - **Name**: `cs2-upgrader`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python server.py`
5. **"Deploy Web Service"** tugmasini bosing. Render sizga bepul `https://cs2-upgrader.onrender.com` havolasini beradi!

---

### 2-usul: Static Site (Eng oson va tezkor, uyquga ketmaydi)
1. Render panelida **"New +" -> "Static Site"** ni tanlang.
2. Repozitoriyani tanlang.
3. Sozlamalar:
   - **Build Command**: bo'sh qoldiring yoki `echo 'Ready'`
   - **Publish Directory**: `.` (nuqta)
4. **"Deploy Static Site"** ni bosing!

---

## 💻 Kompyuterda Lokal Ishga Tushirish

```bash
# Python server orqali
python server.py

# Yoki to'g'ridan-to'g'ri index.html ni brauzerda oching
```
Brauzerda: `http://localhost:8080`
