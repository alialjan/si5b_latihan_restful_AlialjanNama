const mongoose = require('mongoose');

const alamatSchema = new mongoose.Schema({
  jalan: String,
  kota: String,
}, { _id: false });

const mahasiswaSchema = new mongoose.Schema({
  nama: { type: String, required: [true, 'nama wajib diisi'], trim: true },
  nim: { type: String, required: [true, 'nim wajib diisi'], unique: true, trim: true },
  asalMahasiswa: { type: mongoose.Schema.Types.ObjectId, ref: 'AsalMahasiswa', required: [true, 'asal mahasiswa wajib dipilih'] },
  alamat: alamatSchema,
  status: { type: String, enum: ['aktif', 'lulus', 'skors'] },
  catatanSkors: { type: String, trim: true, maxlength: [500, 'catatan skors maksimal 500 karakter'], default: '' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Mahasiswa', mahasiswaSchema);