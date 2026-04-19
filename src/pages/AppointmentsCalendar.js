import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import API from "../api/axios";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

function AppointmentsCalendar() {
  const [events, setEvents] = useState([]);

  const fetchAppointments = async () => {
    const res = await API.get("/appointments", {
      params: { limit: 1000 },
    });

    const formatted = res.data.data.map((a) => ({
      id: a._id,
      title: `${a.patient?.firstName} → ${a.doctor?.name}`,
      start: new Date(a.date),
      end: new Date(a.date),
      resource: a,
    }));

    setEvents(formatted);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div style={{ height: "80vh" }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
      />
    </div>
  );
}

export default AppointmentsCalendar;