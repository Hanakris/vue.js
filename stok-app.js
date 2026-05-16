var app = new Vue({
    el: '#app',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        
        // Data Dummy Utama dari Soal
        stok: [
            { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
            { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
            { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
            { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" }
        ],

        // State untuk Filter & Sort (Data Binding v-model)
        filterUPBJJ: '',
        filterKategori: '',
        filterReorder: false,
        sortBy: 'judul',

        // State Form Input Baru
        newBahan: { kode: '', judul: '', kategori: 'MK Wajib', upbjj: 'Jakarta', lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: '' }
    },

    computed: {
        // Gabungan Fungsi Filter dan Sorting agar tidak recompute berulang kali secara tidak rapi
        filteredAndSortedStok() {
            let result = this.stok;

            // 1. Filter Berdasarkan UPBJJ
            if (this.filterUPBJJ) {
                result = result.filter(item => item.upbjj === this.filterUPBJJ);
            }
            // 2. Filter Berdasarkan Kategori
            if (this.filterKategori) {
                result = result.filter(item => item.kategori === this.filterKategori);
            }
            // 3. Filter khusus kondisi Re-order (qty < safety)
            if (this.filterReorder) {
                result = result.filter(item => item.qty < item.safety || item.qty === 0);
            }

            // 4. Proses Sorting
            result.sort((a, b) => {
                if (this.sortBy === 'qty' || this.sortBy === 'harga') {
                    return a[this.sortBy] - b[b.sortBy];
                } else {
                    return a[this.sortBy].localeCompare(b[this.sortBy]);
                }
            });

            return result;
        }
    },

    methods: {
        // Menentukan Status secara Dinamis (Poin 1.3 Konten Bersyarat)
        getStatus(item) {
            if (item.qty === 0) {
                return { teks: 'Kosong', warna: '#dc3545', simbol: '❌' };
            } else if (item.qty < item.safety) {
                return { teks: 'Menipis', warna: '#fd7e14', simbol: '⚠️' };
            } else {
                return { teks: 'Aman', warna: '#28a745', simbol: '✅' };
            }
        },

        resetFilter() {
            this.filterUPBJJ = '';
            this.filterKategori = '';
            this.filterReorder = false;
            this.sortBy = 'judul';
        },

        // Validasi dan Submit Form Baru (Poin 1.6)
        tambahBahanAjar() {
            // Validasi Sederhana
            if (this.newBahan.qty < 0 || this.newBahan.harga < 0) {
                alert("Jumlah Stok atau Harga tidak boleh minus!");
                return;
            }

            // Push ke array utama
            this.stok.push({ ...this.newBahan });
            
            // Reset form
            this.newBahan = { kode: '', judul: '', kategori: 'MK Wajib', upbjj: 'Jakarta', lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: '' };
            alert("Data Bahan Ajar baru berhasil masuk sistem!");
        }
    },

    watch: {
        // Watcher 1: Sesuai aturan Dependent Option, jika filter UPBJJ berubah, reset Kategori
        filterUPBJJ(newVal) {
            this.filterKategori = '';
            console.log(`Watcher Mendeteksi: UPBJJ berubah menjadi ${newVal || 'Semua'}`);
        },
        // Watcher 2: Memantau perubahan total jumlah item data di memori
        stok: {
            handler(after, before) {
                console.log("Watcher Mendeteksi: Ada perubahan manipulasi data pada array stock.");
            },
            deep: true
        }
    }
});