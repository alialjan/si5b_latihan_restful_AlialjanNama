const AsalMahasiswa = require('../models/asalMahasiswaModel');
const Mahasiswa = require('../models/mahasiswaModel');
const mongoose = require('mongoose');
const { errorHttp } = require('../middlewares/errorHandler');

function validateId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) throw errorHttp(400, 'ID asal mahasiswa tidak valid');
}

function validateOrigin(body) {
  const kota = typeof body.kota === 'string' ? body.kota.trim() : '';
  const provinsi = typeof body.provinsi === 'string' ? body.provinsi.trim() : '';
  if (!kota || !provinsi) throw errorHttp(400, 'kota dan provinsi asal wajib diisi');
  return { kota, provinsi };
}

exports.getAll = async (req, res) => {
  const data = await AsalMahasiswa.find().sort({ provinsi: 1, kota: 1 });
  res.json(data);
};

exports.getById = async (req, res) => {
  validateId(req.params.id);
  const data = await AsalMahasiswa.findById(req.params.id);
  if (!data) throw errorHttp(404, 'Data asal mahasiswa tidak ditemukan');
  res.json(data);
};

exports.create = async (req, res) => {
  try {
    const data = await AsalMahasiswa.create(validateOrigin(req.body));
    res.status(201).json(data);
  } catch (err) {
    if (err.code === 11000) throw errorHttp(409, 'Kota dan provinsi tersebut sudah terdaftar');
    throw err;
  }
};

exports.update = async (req, res) => {
  validateId(req.params.id);
  const update = validateOrigin(req.body);
  try {
    const data = await AsalMahasiswa.findByIdAndUpdate(
      req.params.id,
      update,
      { returnDocument: 'after', runValidators: true }
    );
    if (!data) throw errorHttp(404, 'Data asal mahasiswa tidak ditemukan');
    res.json(data);
  } catch (err) {
    if (err.code === 11000) throw errorHttp(409, 'Kota dan provinsi tersebut sudah terdaftar');
    throw err;
  }
};

exports.remove = async (req, res) => {
  validateId(req.params.id);
  const isUsed = await Mahasiswa.exists({ asalMahasiswa: req.params.id });
  if (isUsed) throw errorHttp(409, 'Asal mahasiswa masih digunakan. Ubah asal mahasiswa terkait terlebih dahulu.');
  const data = await AsalMahasiswa.findByIdAndDelete(req.params.id);
  if (!data) throw errorHttp(404, 'Data asal mahasiswa tidak ditemukan');
  res.status(204).send();
};
