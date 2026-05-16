var app = new Vue({
    el: '#app',
    data: {
        pengirimanList: [
            { kode: "REG", nama: "JNE Regular (3-5 hari)" },
            { kode: "EXP", nama: "JNE Express (1-2 hari)" }
        ],
        paket: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
        ],
        selectedPaketKode: '',
        sequenceNumber: 2, 
        newDO: { nim: '', nama: '', ekspedisi: '' },
        
        // Data dummy awal agar tabel tidak kosong saat pertama kali dibuka
        daftarDO: [
            {
                noDO: "DO2026-001",
                nim: "053311455",
                nama: "Hana Kristanti",
                ekspedisi: "JNE Express (1-2 hari)",
                paketNama: "PAKET IPS Dasar",
                tanggalKirim: "16/05/2026",
                harga: 120000
            }
        ]
    },
    computed: {
        // Otomatis men-generate nomor DO berdasarkan tahun berjalan dan urutan nomor
        generatedDONumber() {
            const tahun = new Date().getFullYear(); 
            const seqStr = String(this.sequenceNumber).padStart(3, '0');
            return `DO${tahun}-${seqStr}`;
        },
        // Mengambil detail paket yang sedang dipilih pada dropdown select
        selectedPaketDetail() {
            return this.paket.find(p => p.kode === this.selectedPaketKode) || null;
        }
    },
    methods: {
        simpanDO() {
            // Validasi data field agar tidak ada yang kosong saat di-submit
            if (!this.newDO.nim || !this.newDO.nama || !this.newDO.ekspedisi || !this.selectedPaketKode) {
                alert("Mohon lengkapi semua data field!");
                return;
            }
            
            // Format tanggal kirim lokal hari ini (DD/MM/YYYY)
            const tanggalHariIni = new Date().toLocaleDateString('id-ID');
            
            // Memasukkan data baru ke dalam array daftarDO
            this.daftarDO.push({
                noDO: this.generatedDONumber,
                nim: this.newDO.nim,
                nama: this.newDO.nama,
                ekspedisi: this.newDO.ekspedisi,
                paketNama: this.selectedPaketDetail.nama,
                tanggalKirim: tanggalHariIni,
                harga: this.selectedPaketDetail.harga
            });
            
            // Menampilkan alert sukses
            alert(`Sukses Menambahkan!\nNomor DO: ${this.generatedDONumber}\nTotal Harga: Rp ${this.selectedPaketDetail.harga.toLocaleString()}`);
            
            // Menaikkan urutan sequence number untuk transaksi berikutnya
            this.sequenceNumber++;
            
            // Mengosongkan kembali isi formulir input setelah sukses
            this.newDO = { nim: '', nama: '', ekspedisi: '' };
            this.selectedPaketKode = '';
        }
    }
});