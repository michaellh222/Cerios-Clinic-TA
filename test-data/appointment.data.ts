
export function buildAppointmentNotes(date: Date): string {
  return `E2E test appointment
Created at: ${date.toLocaleDateString("en-GB")} at ${date.toLocaleTimeString()}`;
}

export function toDateTimeLocal(date: Date, time: string): string {
  const pad = (n: number) => n.toString().padStart(2, "0");
  const [hours, minutes] = time.split(":").map(Number);

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
         `T${pad(hours)}:${pad(minutes)}`;
}
export function getFutureAppointmentDate(daysFromNow = 3): Date {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date;
}

export function toAppointmentDateTime(date: Date, time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);

  const result = new Date(date);
  result.setHours(hours, minutes, 0, 0);

  return result;
}
export function toDoctorPortalDateTime(dateTime: Date): string {
  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    `${dateTime.getFullYear()}-` +
    `${pad(dateTime.getMonth() + 1)}-` +
    `${pad(dateTime.getDate())}` +
    `T${pad(dateTime.getHours())}:${pad(dateTime.getMinutes())}`
  );
}

const appointmentDate = getFutureAppointmentDate();
const createdAt = new Date()

export const appointmentData = {
  patientName: "Alice Wilson",
  patientEmail: "patient.wilson@example.com",
  doctorName: "Dr. James Smith",
  date: appointmentDate,
  time: "12:00",
  notes: buildAppointmentNotes(createdAt),
};

const prescriptionNotes = buildAppointmentNotes(createdAt); 
export const prescriptionData = {
  notes: prescriptionNotes,
  medication: "Paracetamol",
  dosage: "500mg",
  frequency: "Twice a day",
  duration: "5 days",
  instructions: "Avoid alcohol",
};




