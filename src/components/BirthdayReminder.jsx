import React from "react";

const students = [
  { name: "Ravi", dob: "2004-11-28" },
  { name: "Anita", dob: "2005-06-15" },
  { name: "Sara", dob: "2004-12-20" }
];

export default function BirthdayReminder() {
  const today = new Date().toISOString().slice(5, 10); // MM-DD

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Birthday Reminder</h2>

      {students.map((s, index) => {
        const isBirthday = s.dob.slice(5, 10) === today;

        return (
          <div
            key={index}
            style={{
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
              background: isBirthday ? "#ffe6b3" : "#f2f2f2",
              border: isBirthday ? "2px solid orange" : "1px solid #ccc"
            }}
          >
            <strong>{s.name}</strong>
            <br />
            DOB: {s.dob}
            {isBirthday && (
              <div style={{ color: "red", fontWeight: "bold", marginTop: "5px" }}>
                🎉 Today is their Birthday!
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
