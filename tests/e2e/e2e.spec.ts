import { test } from "@playwright/test";
import { AppointmentsPage } from "../../page-objects/Assistant pages/appointment.page";
import { PatientAppointmentsPage } from "../../page-objects/Patient pages/appointment.page";
import { DoctorAppointmentsPage } from "../../page-objects/Doctor pages/appointment.page";
import { DoctorDashboardPage } from "../../page-objects/Doctor pages/dashboard.page";
import { DoctorAppointmentDetailsPage } from "../../page-objects/Doctor pages/appointment.details.page";
import { appointmentData, prescriptionData } from "../../test-data/appointment.data";    
import { loginAsDoctor, loginAsAssistant, loginAsPatient, assistantUser, patientUser, doctorUser} from "../../helpers/auth.helpers";
import { AssistantDashboardPage } from "../../page-objects/Assistant pages/dashboard.page";
import { PatientDashboardPage } from "../../page-objects/Patient pages/dashboard.page";
import { PrescriptionsPage } from "../../page-objects/Patient pages/prescription.page";


test("@e2e Assistant creates appointment, patient can see it and doctor can cancel it", async ({ browser }) => {
  
  // ---------- Assistant ----------
  const assistantContext = await browser.newContext();
  const assistantPage = await assistantContext.newPage();
  const assistantDashboard = new AssistantDashboardPage(assistantPage);
  const assistantAppointments = new AppointmentsPage(assistantPage);
  
  await loginAsAssistant(assistantPage, assistantUser);
  await assistantDashboard.waitUntilLoaded(); 
  await assistantAppointments.waitUntilLoaded();
  await assistantAppointments.clickNewAppointment();
  await assistantAppointments.createAppointment(appointmentData);
  await assistantDashboard.signOut();
  await assistantContext.close();

  // ---------- Patient ----------
  const patientContext = await browser.newContext({
    baseURL: "http://localhost:5173",
  });
  const patientPage = await patientContext.newPage();
  const patientDashboard = new PatientDashboardPage(patientPage);
  const patientAppointments = new PatientAppointmentsPage(patientPage);
  const prescriptions = new PrescriptionsPage(patientPage);
  await loginAsPatient(patientPage, patientUser);
  await patientDashboard.waitUntilLoaded();
  await patientAppointments.goto();
  await patientAppointments.expectAppointmentVisible(appointmentData);
  await patientDashboard.signOut();
  await patientContext.close(); 

  //---------- Doctor -------------
  const doctorContext = await browser.newContext({
    baseURL: "http://localhost:5174",     
  });
  const doctorPage = await doctorContext.newPage();
  const doctorDashboard = new DoctorDashboardPage(doctorPage);
  const doctorAppointments = new DoctorAppointmentsPage(doctorPage);
  const doctorAppointmentDetails = new DoctorAppointmentDetailsPage(doctorPage);

  await loginAsDoctor(doctorPage, doctorUser);
  await doctorDashboard.waitUntilLoaded();
  await doctorAppointments.goto();
  await doctorAppointments.searchPatient(appointmentData.patientName);
  await doctorAppointments.sortByDateTime();
  await doctorAppointments.openAppointmentScheduled(appointmentData);
  await doctorAppointmentDetails.waitUntilLoaded();
  await doctorAppointmentDetails.expectPatientName(
  appointmentData.patientName);
  await doctorAppointmentDetails.expectNotesContain(
  appointmentData.notes);
  await doctorAppointmentDetails.expectScheduledAt(appointmentData);
  await doctorAppointmentDetails.changeStatusToCancelled();
  await doctorDashboard.signOut();
  await doctorContext.close();
});


test("@e2e Assistant creates appointment, patient can see it and doctor can complete it", async ({ browser }) => {
  
  // ---------- Assistant ----------
  const assistantContext = await browser.newContext();
  const assistantPage = await assistantContext.newPage();
  const assistantDashboard = new AssistantDashboardPage(assistantPage);
  const assistantAppointments = new AppointmentsPage(assistantPage);
  
  await loginAsAssistant(assistantPage, assistantUser);
  await assistantDashboard.waitUntilLoaded(); 
  await assistantAppointments.waitUntilLoaded();
  await assistantAppointments.clickNewAppointment();
  await assistantAppointments.createAppointment(appointmentData);
  await assistantDashboard.signOut();
  await assistantContext.close();

  // ---------- Patient ----------
  const patientContext = await browser.newContext({
    baseURL: "http://localhost:5173",
  });
  const patientPage = await patientContext.newPage();
  const patientDashboard = new PatientDashboardPage(patientPage);
  const patientAppointments = new PatientAppointmentsPage(patientPage);
  const patientPrescriptions = new PrescriptionsPage(patientPage);

  await loginAsPatient(patientPage, patientUser);
  await patientDashboard.waitUntilLoaded();
  await patientAppointments.goto();
  await patientAppointments.expectAppointmentVisible(appointmentData);
  await patientDashboard.signOut();

  //---------- Doctor -------------
  const doctorContext = await browser.newContext({
    baseURL: "http://localhost:5174",     
  });
  const doctorPage = await doctorContext.newPage();
  const doctorDashboard = new DoctorDashboardPage(doctorPage);
  const doctorAppointments = new DoctorAppointmentsPage(doctorPage);
  const doctorAppointmentDetails = new DoctorAppointmentDetailsPage(doctorPage);

  await loginAsDoctor(doctorPage, doctorUser);
  await doctorDashboard.waitUntilLoaded();
  await doctorAppointments.goto();
  await doctorAppointments.searchPatient(appointmentData.patientName);
  await doctorAppointments.sortByDateTime();
  await doctorAppointments.openAppointmentScheduled(appointmentData);
  await doctorAppointmentDetails.waitUntilLoaded();
  await doctorAppointmentDetails.expectPatientName(
  appointmentData.patientName);
  await doctorAppointmentDetails.expectNotesContain(
  appointmentData.notes);
  await doctorAppointmentDetails.expectScheduledAt(appointmentData);
  await doctorAppointmentDetails.changeStatusToConfirmed();
  await doctorAppointmentDetails.changeStatusToCompleted();
  await doctorAppointmentDetails.fillPrescription(prescriptionData);
  await doctorDashboard.signOut();
  await doctorContext.close();

  await loginAsPatient(patientPage, patientUser);
  await patientDashboard.waitUntilLoaded();
  await patientPrescriptions.goto();
  await patientPrescriptions.expectPrescriptionVisible({ 
  doctor: "Dr. James Smith",
  ...prescriptionData,
  });
  await patientDashboard.signOut();
  await patientContext.close(); 
});