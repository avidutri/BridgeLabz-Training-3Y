const STUDENTS_URL = "http://localhost:3007/students";

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getStudents() {
  return request(STUDENTS_URL);
}

export function addStudent(student) {
  return request(STUDENTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
}

export function updateStudent(id, student) {
  return request(`${STUDENTS_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
}

export function deleteStudent(id) {
  return request(`${STUDENTS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
