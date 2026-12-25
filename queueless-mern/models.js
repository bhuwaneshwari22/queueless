const { Schema, model } = require('mongoose');
const token = new Schema({
  day: String, number: Number, name: String, secret: { type: String, unique: true, sparse: true },
  status: { type: String, default: 'waiting' }, doctor: Number, due: String,
  slot: Boolean, active: { type: Boolean, default: true },
  reason: String, summary: String, called_at: Number, done_at: Number });
// One active booking per doctor, date and time
token.index({ doctor: 1, day: 1, due: 1 },
  { unique: true, partialFilterExpression: { slot: true, active: true } });
exports.Token = model('Token', token);
exports.Counter = model('Counter', new Schema({ _id: String, value: Number }));
