const mongoose = require('mongoose');

const asalMahasiswaSchema = new mongoose.Schema({
  kota: { type: String, required: [true, 'kota asal wajib diisi'], trim: true },
  provinsi: { type: String, required: [true, 'provinsi asal wajib diisi'], trim: true },
}, { timestamps: true, collection: 'asal_mahasiswa' });

asalMahasiswaSchema.index({ kota: 1, provinsi: 1 }, { unique: true });

module.exports = mongoose.model('AsalMahasiswa', asalMahasiswaSchema);
