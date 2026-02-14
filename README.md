# Clinician Dispatch Dashboard

This project is a React + TypeScript single-page application that helps care coordinators assign the most optimal clinician for a patient home visit by minimizing total travel distance.

The system evaluates clinician routes and returns a ranked list along with the best assignment.

---

## ✨ Features

- Enter patient address and select if a lab drop-off is required
- Automatically simulate patient geocoding(random distance 1 to 100)
- Rank clinicians by total route distance
- Highlight the optimal clinician
- Dynamically select the best lab per clinician route
- Clean, domain-driven architecture
- Mock distance generator 
- Haversine distance support (bonus)

---

## 🧠 Visit Optimization Logic

Two visit workflows are supported:

### Standard Visit
Clinician → Patient → Clinician

### Lab Visit
Clinician → Patient → Lab → Clinician

For lab-required visits:

- Every clinician is evaluated against **all labs**
- The lab that minimizes the **total route distance for that clinician** is selected
- Clinicians are ranked by total travel distance

This reflects a real dispatch optimization approach.

---

## 🏗️ Tech Stack

- React
- TypeScript
- Vite
- TailwindCSS

---

## 📂 Project Structure

src
├── app → Application layout
├── components → UI components
├── data → Static clinicians & labs
├── interface → Type definitions
├── hooks → State orchestration
├── services → find nearest clinician & distance calculator
├── utils → Geolocation helpers

## ⚙️ Getting Started

### Install dependencies

npm install
npm run dev

## 📌 Assumptions

Due to limited product and operational context, the following assumptions were made:

## Clinicians

All clinicians are available

All start from home

All have the required skills for the visit

## Visits

Only one patient visit is dispatched at a time

No time-window constraints

No scheduling conflicts

## Labs

Lab is dynamically selected per clinician route

Lab hours and capacity are not considered

## Distance

Traffic and road networks are not included in MVP


## 🚧 MVP → Production Limitations

If released to production, the following challenges would appear:

1. Distance Accuracy

Haversine distance does not reflect real driving routes or traffic.

2. No Real-Time Clinician Availability

The system does not account for:

Active visits

Shift schedules

PTO

Current clinician location

3. No Time-Based Optimization

Only distance is optimized. Real systems must consider:

Appointment time windows

Visit duration

SLA / urgency

4. Static Patient Geocoding

Patient address is not converted using a real geocoding API.

5. Single-Visit Optimization

The system does not support multi-visit route batching.

6. Lab Constraints Not Modeled

The system does not consider:

Lab operating hours

Cutoff times

Processing capacity