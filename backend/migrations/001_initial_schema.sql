
CREATE TABLE specialties (id BIGSERIAL PRIMARY KEY, name VARCHAR(120) NOT NULL UNIQUE, description TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE TABLE doctors (id BIGSERIAL PRIMARY KEY, name VARCHAR(160) NOT NULL, specialty_id BIGINT NOT NULL REFERENCES specialties(id) ON UPDATE CASCADE ON DELETE RESTRICT, email VARCHAR(254) NOT NULL UNIQUE, phone VARCHAR(40), available_days TEXT[] NOT NULL DEFAULT '{}', created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE TABLE appointments (id BIGSERIAL PRIMARY KEY, patient_name VARCHAR(160) NOT NULL, doctor_id BIGINT NOT NULL REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE RESTRICT, appointment_date TIMESTAMPTZ NOT NULL, status VARCHAR(24) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','checked_in','completed','cancelled')), notes TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX doctors_specialty_id_idx ON doctors(specialty_id);
CREATE INDEX appointments_doctor_id_idx ON appointments(doctor_id);
CREATE INDEX appointments_date_idx ON appointments(appointment_date);
CREATE INDEX appointments_status_idx ON appointments(status);
