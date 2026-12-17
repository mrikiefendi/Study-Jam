# Penjelasan Website Profil dan To-Do List

Dokumen ini menjelaskan cara kerja proyek dari struktur HTML, aturan CSS, sampai interaksi JavaScript.

## 1. Struktur proyek

```text
todo-list/
├── index.html
├── todo.html
├── style.css
├── script.js
└── makrab_3.JPG
```

- `index.html` adalah halaman profil utama.
- `todo.html` adalah halaman daftar tugas.
- `style.css` mengatur tampilan kedua halaman.
- `script.js` mengatur interaksi checkbox dan tombol hapus pada daftar tugas.
- `makrab_3.JPG` adalah gambar yang ditampilkan pada bagian profil.

## 2. HTML: menyusun isi halaman

HTML memberikan struktur dan makna pada konten. Kedua halaman menggunakan kerangka dokumen yang sama:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website Profil Pribadi</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Konten halaman -->
    <script src="script.js"></script>
</body>
</html>
```

- `<!DOCTYPE html>` memberi tahu browser bahwa dokumen menggunakan HTML modern.
- `lang="id"` menyatakan bahasa utama halaman adalah Bahasa Indonesia.
- `meta charset="UTF-8"` mendukung karakter dan tanda baca umum.
- `meta viewport` membantu halaman menyesuaikan lebar layar ponsel.
- `<title>` menentukan judul tab browser.
- `<link rel="stylesheet">` menghubungkan HTML dengan file CSS.
- `<script src="script.js">` memuat JavaScript. Script diletakkan menjelang akhir `body` agar elemen halaman sudah tersedia saat JavaScript dijalankan.

### Elemen semantik

Halaman menggunakan elemen semantik agar bagian-bagiannya mudah dikenali:

- `<header>` berisi judul dan pengantar halaman.
- `<nav>` berisi tautan navigasi.
- `<main>` membungkus konten utama.
- `<section>` mengelompokkan konten dengan topik tertentu.
- `<footer>` menampilkan informasi penutup.

Di `index.html`, beberapa `section` mempunyai `id`, misalnya `id="profil"` dan `id="kontak"`. Nilai ini menjadi tujuan tautan navigasi seperti `<a href="#profil">Profil</a>`. Tautan `href="todo.html"` membuka file halaman lain, bukan bagian di halaman yang sama.

### Navigasi menggunakan list

Menu navigasi menggunakan daftar tidak berurutan (`ul`). Setiap item menu berada di dalam `li`, dan teks menu dibuat menjadi tautan dengan `a`:

```html
<nav>
    <ul>
        <li><a href="#beranda">Beranda</a></li>
        <li><a href="#profil">Profil</a></li>
        <li><a href="#keahlian">Keahlian</a></li>
        <li><a href="todo.html">To-Do List</a></li>
        <li><a href="#kontak">Kontak</a></li>
    </ul>
</nav>
```

`todo.html` memiliki navigasi serupa dengan satu item untuk kembali ke `index.html`.

### Konten profil dan keahlian

Bagian profil menampilkan gambar menggunakan `<img>`. Atribut `src` menentukan lokasi file gambar, `alt` memberi keterangan teks, dan `width` menentukan lebar gambar:

```html
<img src="makrab_3.JPG" alt="Foto profil saya" width="200">
```

Nama dan jurusan menggunakan list agar setiap informasi tampil sebagai item terpisah:

```html
<ul class="profil-list">
    <li><strong>Nama:</strong> Lanjib</li>
    <li><strong>Jurusan:</strong> Informatika</li>
</ul>
```

`strong` menandai label agar terlihat lebih tegas. Bagian keahlian juga menggunakan `ul` dan `li`, tetapi tetap menampilkan bullet sebagai daftar kemampuan.

### Form kontak

Form pada `index.html` berisi input Nama, Email, Pesan, dan tombol kirim. Setiap `<label>` dihubungkan ke input dengan pasangan `for` dan `id`. Contohnya, `for="nama"` terhubung ke `id="nama"`. Hubungan ini membantu pengguna memilih kolom melalui label.

Form kontak saat ini hanya berupa struktur tampilan. `script.js` tidak menangani pengiriman pesan, sehingga fungsi kirim ke server atau email belum tersedia.

### Halaman daftar tugas

`todo.html` memiliki form untuk memasukkan tugas baru. `id` pada form, input, dan list memungkinkan JavaScript menemukan elemen-elemen tersebut:

```html
<form id="todo-form" class="todo-form">
    <input id="todo-input" type="text" placeholder="Tambah tugas baru..." required>
    <button type="submit">Tambah</button>
</form>
```

Di bawah form, tugas ditampilkan sebagai list. Setiap item berisi checkbox, teks tugas, dan tombol hapus:

```html
<ul class="todo-list">
    <li class="todo-item">
        <label class="todo-label">
            <input type="checkbox">
            <span class="todo-text">Membuat halaman To-Do</span>
        </label>
        <button type="button" class="delete-btn">Hapus</button>
    </li>
</ul>
```

Class seperti `todo-list`, `todo-item`, dan `delete-btn` menjadi penanda bagi CSS dan JavaScript. Tugas pertama di halaman saat ini memiliki checkbox `checked` dan class `completed`, sehingga ditampilkan sebagai tugas yang sudah selesai.

## 3. CSS: mengatur tampilan

CSS mengatur warna, jarak, ukuran, dan tata letak. Aturan CSS umumnya terdiri dari selector dan deklarasi:

```css
body {
  color: #1f2937;
  line-height: 1.6;
}
```

`body` adalah selector. `color` dan `line-height` adalah properti, sedangkan nilai di sebelah kanannya adalah pengaturan.

### Reset dan box model

Selector `*` menerapkan aturan dasar ke semua elemen:

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: system-ui, sans-serif;
}
```

Margin dan padding awal dihapus supaya jarak dapat diatur secara konsisten. `box-sizing: border-box` membuat padding dan border ikut dihitung dalam ukuran elemen.

### Tata letak halaman

- `body` mengatur warna latar, warna teks, tinggi minimum, dan jarak antarbaris.
- `header` memberikan latar biru dan meratakan teks ke tengah.
- `nav` membuat area navigasi menempel di bagian atas saat halaman digulir (`position: sticky`).
- `nav ul` menggunakan Flexbox untuk menyusun menu berjajar. `flex-wrap: wrap` mengizinkan menu pindah baris ketika ruang tidak cukup.
- `main` membatasi lebar konten dan menggunakan jarak antarbagian.
- `section` membuat setiap kelompok konten tampak seperti kartu putih dengan border, sudut membulat, dan bayangan.
- `footer` meratakan teks ke tengah dan memberi jarak di sekelilingnya.

### Selector untuk list dan form

`section ul:not(.todo-list)` memilih list di dalam section selain daftar tugas. Karena itu daftar keahlian tetap memiliki indentasi. `.profil-list` memberikan aturan khusus pada list profil, menghilangkan bullet dan indentasi agar informasi profil terlihat lebih sederhana.

Aturan `form input`, `form textarea`, dan tombol mengatur ukuran, border, padding, serta warna kontrol form. Selector `.todo-list`, `.todo-item`, `.todo-label`, dan `.delete-btn` mengatur tampilan daftar tugas, checkbox, serta tombol hapus.

Ketika sebuah tugas memiliki class `completed`, aturan berikut memberi efek selesai:

```css
.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #6b7280;
}
```

### Tampilan layar kecil

Aturan `@media (max-width: 420px)` hanya berlaku pada layar dengan lebar maksimal 420 piksel. Di dalamnya, form to-do yang menggunakan class `.todo-form` akan berubah menjadi susunan vertikal. Aturan `.container` juga mengurangi padding bila class tersebut digunakan.

## 4. JavaScript: membuat daftar tugas interaktif

JavaScript mengambil elemen HTML menggunakan DOM (Document Object Model). Kode memilih setiap item tugas dan mengambil checkbox serta tombol hapusnya:

```js
document.querySelectorAll(".todo-list li").forEach(function (item) {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const deleteButton = item.querySelector(".delete-btn");
});
```

`querySelectorAll(".todo-list li")` memilih tugas yang sudah ada di HTML. Fungsi `setupTodoItem` memasang interaksi pada checkbox dan tombol hapus. Pemeriksaan elemen form memastikan fitur tambah tugas hanya berjalan di halaman yang memiliki form tersebut.

Saat form dikirim, `preventDefault()` mencegah halaman dimuat ulang. JavaScript mengambil teks input dengan `trim()`, membuat elemen tugas baru menggunakan `createElement`, lalu memasukkannya ke dalam list. Teks diatur melalui `textContent` agar diperlakukan sebagai teks biasa. Setelah item ditambahkan, form dikosongkan dan fokus kembali ke input.

### Menandai tugas selesai

JavaScript memasang event `change` pada checkbox. Saat checkbox berubah, kode:

```js
item.classList.toggle("completed", checkbox.checked);
```

menambahkan class `completed` ketika checkbox dicentang dan menghapusnya ketika checkbox tidak dicentang. CSS kemudian menampilkan teks tercoret untuk tugas yang selesai.

### Menghapus tugas

Tombol dengan class `.delete-btn` mendapat event `click`. Saat tombol diklik, `li.remove()` menghapus item tugas tersebut dari halaman.

## 5. Alur saat halaman dibuka

1. Browser membaca struktur HTML.
2. File `style.css` dimuat untuk menata halaman.
3. Setelah elemen halaman tersedia, `script.js` dijalankan.
4. JavaScript memasang event pada tugas yang sudah ada dan form tambah tugas.
5. Pengguna dapat menambah tugas, mencentang tugas untuk menandai selesai, atau menghapus tugas.

## 6. Cara menjalankan

Buka `index.html` langsung di browser, lalu gunakan tautan **To-Do List** untuk membuka halaman tugas. Untuk menjalankan melalui server lokal, buka PowerShell di folder proyek dan jalankan:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Kemudian kunjungi `http://127.0.0.1:4173/index.html`.


MULAI

AMBIL elemen form dengan ID "todo-form"
AMBIL elemen input dengan ID "todo-input"
AMBIL elemen daftar tugas dengan class "todo-list"

FUNGSI setupTodoItem(item)

    AMBIL checkbox dari item
    AMBIL tombol hapus dari item

    JIKA checkbox dicentang
        TAMBAHKAN class "completed" pada item
    JIKA TIDAK
        HAPUS class "completed" dari item

    KETIKA checkbox berubah
        UBAH status class "completed"
        SESUAIKAN dengan kondisi checkbox

    KETIKA tombol hapus diklik
        HAPUS item dari daftar tugas

SELESAI FUNGSI


UNTUK SETIAP item yang ada di daftar tugas
    PANGGIL setupTodoItem(item)
SELESAI PERULANGAN


JIKA form, input, dan daftar tugas tersedia

    KETIKA form dikirim (submit)

        CEGAH halaman melakukan refresh

        AMBIL teks tugas dari input
        HAPUS spasi di awal dan akhir teks

        JIKA teks tugas kosong
            HENTIKAN proses
        AKHIR JIKA

        BUAT elemen daftar tugas baru (li)
        ATUR class menjadi "todo-item"

        BUAT elemen label
        ATUR class menjadi "todo-label"

        BUAT checkbox baru
        ATUR tipe menjadi checkbox

        BUAT elemen teks (span)
        ATUR class menjadi "todo-text"
        ISI dengan teks tugas

        MASUKKAN checkbox dan teks ke dalam label

        BUAT tombol hapus
        ATUR tipe tombol menjadi button
        ATUR class menjadi "delete-btn"
        ATUR teks tombol menjadi "Hapus"

        MASUKKAN label dan tombol hapus ke dalam item

        TAMBAHKAN item baru ke daftar tugas

        PANGGIL setupTodoItem(item)

        KOSONGKAN form
        FOKUSKAN kembali ke input

    SELESAI KETIKA

AKHIR JIKA

SELESAI