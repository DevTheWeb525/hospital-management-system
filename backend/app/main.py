from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import engine, Base
from app.database import models

from app.routers import patients
from app.routers import departments
from app.routers import doctors
from app.routers import auth
from app.routers import wards
from app.routers import beds
from app.routers import appointments
from app.routers import emergencies
from app.routers import dashboard
from app.routers import admissions
from app.routers import billing
from app.routers import prescriptions


app = FastAPI(
    title="Hospital Management System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


app.include_router(patients.router)
app.include_router(departments.router)
app.include_router(doctors.router)
app.include_router(auth.router)
app.include_router(wards.router)
app.include_router(beds.router)
app.include_router(appointments.router)
app.include_router(emergencies.router)
app.include_router(dashboard.router)
app.include_router(
    admissions.router
)
app.include_router(
    billing.router
)
app.include_router(
    prescriptions.router
)

@app.get("/")
def root():
    return {
        "message": "Hospital Management System is running",
        "version": app.version
    }


@app.get("/database-test")
def database_test():
    try:
        with engine.connect():
            return {
                "status": "success",
                "message": "MySQL database connected successfully"
            }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }