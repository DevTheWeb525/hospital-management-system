from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    Date,
    DateTime,
    ForeignKey,
    Text,
    Enum,
    Time,
    Float
)
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database.connection import Base


class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(
        Enum("ADMIN", "DOCTOR", "RECEPTIONIST"),
        nullable=False
    )
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    doctor = relationship("Doctor", back_populates="user", uselist=False)


class Department(Base):
    __tablename__ = "departments"

    department_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False)
    description = Column(Text)

    doctors = relationship("Doctor", back_populates="department")


class Doctor(Base):
    __tablename__ = "doctors"

    doctor_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), unique=True)
    department_id = Column(
        Integer,
        ForeignKey("departments.department_id")
    )
    name = Column(String(100), nullable=False)
    specialization = Column(String(100))
    phone = Column(String(20))
    availability_status = Column(
        Enum("AVAILABLE", "BUSY", "OFF_DUTY"),
        default="AVAILABLE"
    )

    user = relationship("User", back_populates="doctor")
    department = relationship("Department", back_populates="doctors")

    patients = relationship("Patient", back_populates="doctor")
    appointments = relationship(
        "Appointment",
        back_populates="doctor"
    )
    emergency_cases = relationship(
        "EmergencyCase",
        back_populates="doctor"
    )


class Patient(Base):
    __tablename__ = "patients"

    patient_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    date_of_birth = Column(Date)
    gender = Column(
        Enum("MALE", "FEMALE", "OTHER")
    )
    phone = Column(String(20))
    address = Column(String(255))
    blood_group = Column(String(10))

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id")
    )

    status = Column(
        Enum(
            "WAITING",
            "UNDER_EXAMINATION",
            "ADMITTED",
            "UNDER_TREATMENT",
            "DISCHARGED"
        ),
        default="WAITING"
    )

    admission_date = Column(DateTime)
    discharge_date = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)

    doctor = relationship(
        "Doctor",
        back_populates="patients"
    )

    appointments = relationship(
        "Appointment",
        back_populates="patient"
    )

    emergency_cases = relationship(
        "EmergencyCase",
        back_populates="patient"
    )


class Ward(Base):
    __tablename__ = "wards"

    ward_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    ward_type = Column(String(50))
    floor = Column(Integer)

    beds = relationship("Bed", back_populates="ward")


class Bed(Base):
    __tablename__ = "beds"

    bed_id = Column(Integer, primary_key=True, index=True)

    ward_id = Column(
        Integer,
        ForeignKey("wards.ward_id")
    )

    bed_number = Column(String(20), nullable=False)
    bed_type = Column(String(50))

    status = Column(
        Enum(
            "AVAILABLE",
            "OCCUPIED",
            "RESERVED",
            "MAINTENANCE"
        ),
        default="AVAILABLE"
    )

    ward = relationship("Ward", back_populates="beds")

    emergency_cases = relationship(
        "EmergencyCase",
        back_populates="bed"
    )


class Appointment(Base):
    __tablename__ = "appointments"

    appointment_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id")
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id")
    )

    appointment_date = Column(Date, nullable=False)
    appointment_time = Column(Time, nullable=False)

    status = Column(
        Enum(
            "SCHEDULED",
            "COMPLETED",
            "CANCELLED",
            "NO_SHOW"
        ),
        default="SCHEDULED"
    )

    reason = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    patient = relationship(
        "Patient",
        back_populates="appointments"
    )

    doctor = relationship(
        "Doctor",
        back_populates="appointments"
    )


class EmergencyCase(Base):
    __tablename__ = "emergency_cases"

    emergency_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id")
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id")
    )

    bed_id = Column(
        Integer,
        ForeignKey("beds.bed_id")
    )

    priority = Column(
        Enum("CRITICAL", "HIGH", "MEDIUM", "LOW"),
        nullable=False
    )

    description = Column(Text)

    status = Column(
        Enum(
            "ACTIVE",
            "UNDER_TREATMENT",
            "RESOLVED"
        ),
        default="ACTIVE"
    )

    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime)

    patient = relationship(
        "Patient",
        back_populates="emergency_cases"
    )

    doctor = relationship(
        "Doctor",
        back_populates="emergency_cases"
    )

    bed = relationship(
        "Bed",
        back_populates="emergency_cases"
    )


class Admission(Base):
    __tablename__ = "admissions"

    admission_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id"),
        nullable=False
    )

    bed_id = Column(
        Integer,
        ForeignKey("beds.bed_id"),
        nullable=False
    )

    admission_date = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    discharge_date = Column(
        DateTime,
        nullable=True
    )

    status = Column(
        String(30),
        default="ADMITTED",
        nullable=False
    )

class Bill(Base):
    __tablename__ = "bills"

    bill_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    admission_id = Column(
        Integer,
        ForeignKey("admissions.admission_id"),
        nullable=True
    )

    amount = Column(
        Float,
        nullable=False
    )

    payment_status = Column(
        String(30),
        default="PENDING",
        nullable=False
    )

    payment_method = Column(
        String(30),
        nullable=True
    )

    description = Column(
        String(255),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )    

class Prescription(Base):
    __tablename__ = "prescriptions"

    prescription_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id"),
        nullable=False
    )

    medicine = Column(
        String(150),
        nullable=False
    )

    dosage = Column(
        String(100),
        nullable=False
    )

    frequency = Column(
        String(100),
        nullable=False
    )

    duration = Column(
        String(100),
        nullable=False
    )

    instructions = Column(
        String(500),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )    