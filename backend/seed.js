// Seeds only the isolated test database; never run this script against production.
process.env.NODE_ENV = 'test';
const dotenv = await import('dotenv');
dotenv.config();
process.env.MONGODB_DATABASE = process.env.MONGODB_TEST_DATABASE || 'dental_clinic_test';
const { connectMongo, disconnectMongo } = await import('./src/mongo.js');
const { default: Patient } = await import('./src/models/Patient.js');
const { pool } = await import('./src/db.js');

const samplePatients = [
  { name: 'Amina Shah', dateOfBirth: '1991-04-12', contactNumber: '+92 300 1112233', email: 'amina.shah@example.com', assignedDoctorId: '1', medicalHistory: [{ diagnosis: 'Dental caries', treatment: 'Composite filling', date: '2023-06-10' }] },
  { name: 'Bilal Ahmed', dateOfBirth: '1985-09-23', contactNumber: '+92 301 2223344', email: 'bilal.ahmed@example.com', assignedDoctorId: '1', medicalHistory: [{ diagnosis: 'Gingivitis', treatment: 'Scaling and oral hygiene advice', date: '2022-11-05' }] },
  { name: 'Sana Malik', dateOfBirth: '2000-02-18', contactNumber: '+92 302 3334455', email: 'sana.malik@example.com', assignedDoctorId: '2', medicalHistory: [{ diagnosis: 'Malocclusion', treatment: 'Orthodontic assessment', date: '2024-01-15' }] },
  { name: 'Usman Tariq', dateOfBirth: '1978-12-02', contactNumber: '+92 303 4445566', email: 'usman.tariq@example.com', assignedDoctorId: '2', medicalHistory: [{ diagnosis: 'Tooth sensitivity', treatment: 'Desensitizing treatment', date: '2023-08-20' }] },
  { name: 'Hira Qureshi', dateOfBirth: '1995-07-30', contactNumber: '+92 304 5556677', email: 'hira.qureshi@example.com', assignedDoctorId: '3', medicalHistory: [{ diagnosis: 'Impacted wisdom tooth', treatment: 'Oral surgery consultation', date: '2024-03-02' }] },
  { name: 'Danish Iqbal', dateOfBirth: '1989-05-14', contactNumber: '+92 305 6667788', email: 'danish.iqbal@example.com', assignedDoctorId: '3', medicalHistory: [{ diagnosis: 'Periodontitis', treatment: 'Periodontal maintenance', date: '2022-09-12' }] },
  { name: 'Noor Fatima', dateOfBirth: '2003-10-09', contactNumber: '+92 306 7778899', email: 'noor.fatima@example.com', assignedDoctorId: '1', medicalHistory: [{ diagnosis: 'Dental crowding', treatment: 'Treatment planning', date: '2024-02-21' }] },
  { name: 'Hamza Raza', dateOfBirth: '1972-01-26', contactNumber: '+92 307 8889900', email: 'hamza.raza@example.com', assignedDoctorId: '2', medicalHistory: [{ diagnosis: 'Missing molar', treatment: 'Implant consultation', date: '2023-12-04' }] },
  { name: 'Maham Ali', dateOfBirth: '1998-11-11', contactNumber: '+92 308 9990011', email: 'maham.ali@example.com', assignedDoctorId: '3', medicalHistory: [{ diagnosis: 'Enamel erosion', treatment: 'Preventive care plan', date: '2024-04-18' }] },
  { name: 'Zain Hassan', dateOfBirth: '1982-06-07', contactNumber: '+92 309 1011121', email: 'zain.hassan@example.com', assignedDoctorId: '1', medicalHistory: [{ diagnosis: 'Recurrent cavities', treatment: 'Restorative treatment review', date: '2023-10-29' }] },
];

try {
  const doctorResult = await pool.query('SELECT id FROM doctors ORDER BY id');
  if (!doctorResult.rowCount) throw new Error('Seed requires at least one doctor in PostgreSQL. Create a doctor first.');
  const doctorIds = doctorResult.rows.map(row => String(row.id));
  samplePatients.forEach((patient, index) => { patient.assignedDoctorId = doctorIds[index % doctorIds.length]; });
  await connectMongo();
  const operations = samplePatients.map(patient => ({
    updateOne: { filter: { email: patient.email }, update: { $set: patient }, upsert: true },
  }));
  const result = await Patient.bulkWrite(operations, { ordered: true });
  console.log(`Test patient seed complete: ${samplePatients.length} records processed.`, result);
} catch (error) {
  console.error('Patient seed failed:', error);
  process.exitCode = 1;
} finally {
  await disconnectMongo();
  await pool.end();
}
