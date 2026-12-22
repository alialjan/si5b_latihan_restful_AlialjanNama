const Mahasiswa = require('../models/mahasiswaModel');
const AsalMahasiswa = require('../models/asalMahasiswaModel');
const mongoose = require('mongoose');
const { errorHttp } = require('../middlewares/errorHandler');

exports.create = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.body.asalMahasiswa) || !(await AsalMahasiswa.exists({ _id: req.body.asalMahasiswa }))) {
      return res.status(400).json({ message: 'asal mahasiswa tidak valid atau belum dipilih' });
    }
    if (req.body.status === 'skors' && (typeof req.body.catatanSkors !== 'string' || !req.body.catatanSkors.trim())) {
      return res.status(400).json({ message: 'catatanSkors wajib diisi untuk mahasiswa yang diskors' });
    }
    const mahasiswa = await Mahasiswa.create({
      ...req.body,
      status: req.body.status || 'aktif',
    });
    res.status(201).json(mahasiswa);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  const data = await Mahasiswa.find().populate('asalMahasiswa', 'kota provinsi');
  res.json(data);
};

exports.getById = async (req, res) => {
  const data = await Mahasiswa.findById(req.params.id).populate('asalMahasiswa', 'kota provinsi');
  if (!data) throw errorHttp(404, 'Data tidak ditemukan');
  res.json(data);
};
exports.update = async (req, res) => {
  if (req.body.asalMahasiswa && (!mongoose.Types.ObjectId.isValid(req.body.asalMahasiswa) || !(await AsalMahasiswa.exists({ _id: req.body.asalMahasiswa })))) {
    throw errorHttp(400, 'asal mahasiswa tidak valid');
  }
  if (Object.prototype.hasOwnProperty.call(req.body, 'asalMahasiswa') && !req.body.asalMahasiswa) {
    throw errorHttp(400, 'asal mahasiswa wajib dipilih');
  }
  if (req.body.status === 'skors' && (typeof req.body.catatanSkors !== 'string' || !req.body.catatanSkors.trim())) {
    throw errorHttp(400, 'catatanSkors wajib diisi untuk mahasiswa yang diskors');
  }
  const data = await Mahasiswa.findByIdAndUpdate(
    req.params.id,
    req.body,
    { returnDocument: 'after', runValidators: true }
  ).populate('asalMahasiswa', 'kota provinsi');
  if (!data) throw errorHttp(404, 'Data tidak ditemukan');
  res.json(data);
};

exports.remove = async (req, res) => {
  const data = await Mahasiswa.findByIdAndDelete(req.params.id);
  if (!data) throw errorHttp(404, 'Data tidak ditemukan');
  res.status(204).send();
};