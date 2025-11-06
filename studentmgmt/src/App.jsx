import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8080/api';

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [view, setView] = useState('list');
  const [newStudent, setNewStudent] = useState({ name: '', rollNumber: '', className: '' });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [markEntry, setMarkEntry] = useState({
    subject: '',
    term: 'QUARTERLY',
    marks: ''
  });
  const [marksheet, setMarksheet] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_URL}/students`);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.rollNumber || !newStudent.className) {
      alert('Please fill all fields');
      return;
    }
    try {
      const response = await fetch(`${API_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server error:', errorText);
        alert('Failed to add student. Please check console for details.');
        return;
      }
      
      setNewStudent({ name: '', rollNumber: '', className: '' });
      await fetchStudents();
      setView('list');
      alert('Student added successfully!');
    } catch (err) {
      console.error('Error adding student:', err);
      alert('Error: ' + err.message);
    }
  };

  const handleAddMarks = async () => {
    if (!markEntry.subject || !markEntry.marks) {
      alert('Please fill subject and marks');
      return;
    }
    try {
      const payload = {
        subject: markEntry.subject,
        term: markEntry.term,
        marks: parseInt(markEntry.marks)
      };
      
      await fetch(`${API_URL}/students/${selectedStudent.id}/marks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setMarkEntry({ subject: '', term: 'QUARTERLY', marks: '' });
      alert('Marks added successfully');
    } catch (err) {
      console.error('Error adding marks:', err);
    }
  };

  const viewMarksheet = async (student, term) => {
    try {
      const url = term === 'COMBINED' 
        ? `${API_URL}/students/${student.id}/marksheet/combined`
        : `${API_URL}/students/${student.id}/marksheet?term=${term}`;
      
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Failed to fetch marksheet');
      }
      const data = await res.json();
      setMarksheet(data);
      setView('marksheet');
    } catch (err) {
      console.error('Error fetching marksheet:', err);
      alert('Error loading marksheet: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Student Management System</h1>

        {view === 'list' && (
          <div>
            <button
              onClick={() => setView('add')}
              className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Add Student
            </button>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-600">Roll No</th>
                    <th className="px-4 py-3 text-left text-gray-600">Name</th>
                    <th className="px-4 py-3 text-left text-gray-600">Class</th>
                    <th className="px-4 py-3 text-left text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className="border-t">
                      <td className="px-4 py-3">{student.rollNumber}</td>
                      <td className="px-4 py-3">{student.name}</td>
                      <td className="px-4 py-3">{student.className}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => {
                            setSelectedStudent(student);
                            setView('marks');
                          }}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 mr-2"
                        >
                          Add Marks
                        </button>
                        <button
                          onClick={() => viewMarksheet(student, 'COMBINED')}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                        >
                          View Marksheet
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'add' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-700">Add New Student</h2>
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Roll Number</label>
                <input
                  type="text"
                  value={newStudent.rollNumber}
                  onChange={(e) => setNewStudent({ ...newStudent, rollNumber: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Class</label>
                <input
                  type="text"
                  value={newStudent.className}
                  onChange={(e) => setNewStudent({ ...newStudent, className: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <button onClick={handleAddStudent} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2">
                Add Student
              </button>
              <button onClick={() => setView('list')} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                Cancel
              </button>
            </div>
          </div>
        )}

        {view === 'marks' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-700">
              Add Marks for {selectedStudent?.name}
            </h2>
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
              <p className="text-sm text-blue-800">
                <strong>Instructions:</strong> Enter marks for each subject separately. 
                Select the term (Quarterly/Half Yearly/Final) and enter marks for that specific term only.
                The system will automatically combine marks when generating marksheets.
              </p>
            </div>
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={markEntry.subject}
                  onChange={(e) => setMarkEntry({ ...markEntry, subject: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="e.g., Mathematics, Science, English"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Term</label>
                <select
                  value={markEntry.term}
                  onChange={(e) => setMarkEntry({ ...markEntry, term: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="QUARTERLY">Quarterly Exam</option>
                  <option value="HALF_YEARLY">Half Yearly Exam</option>
                  <option value="FINAL">Final Exam</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Marks (for {markEntry.term === 'QUARTERLY' ? 'Quarterly' : markEntry.term === 'HALF_YEARLY' ? 'Half Yearly' : 'Final'} term)
                </label>
                <input
                  type="number"
                  value={markEntry.marks}
                  onChange={(e) => setMarkEntry({ ...markEntry, marks: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter marks"
                  min="0"
                  max="100"
                />
              </div>
              <button onClick={handleAddMarks} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 mr-2">
                Add Marks
              </button>
              <button onClick={() => setView('list')} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                Back to List
              </button>
            </div>
          </div>
        )}

        {view === 'marksheet' && marksheet && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="border-4 border-gray-800 p-6">
              <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 border-b-2 border-gray-300 pb-3">
                MARKSHEET
              </h2>
              <div className="mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-2"><strong>Student Name:</strong> {marksheet.studentName}</p>
                  <p className="mb-2"><strong>Roll Number:</strong> {marksheet.rollNumber}</p>
                </div>
                <div>
                  <p className="mb-2"><strong>Class:</strong> {marksheet.className}</p>
                  <p className="mb-2"><strong>Academic Year:</strong> 2024-2025</p>
                </div>
              </div>

              {/* Quarterly Results Section */}
              {marksheet.quarterlyResult && marksheet.quarterlyResult.scores.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-3 bg-blue-100 p-2 border-2 border-blue-300">
                    {marksheet.quarterlyResult.termName}
                  </h3>
                  <table className="w-full border-2 border-gray-800 mb-2">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border-2 border-gray-800 px-4 py-2 text-left">Subject</th>
                        <th className="border-2 border-gray-800 px-4 py-2 text-center w-32">Marks Obtained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marksheet.quarterlyResult.scores.map((score, idx) => (
                        <tr key={idx}>
                          <td className="border-2 border-gray-800 px-4 py-2">{score.subject}</td>
                          <td className="border-2 border-gray-800 px-4 py-2 text-center font-semibold">
                            {score.marks}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-yellow-100 font-bold">
                        <td className="border-2 border-gray-800 px-4 py-2">TOTAL</td>
                        <td className="border-2 border-gray-800 px-4 py-2 text-center text-lg">
                          {marksheet.quarterlyResult.total}/{marksheet.quarterlyResult.maxMarks}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* Half Yearly Results Section */}
              {marksheet.halfYearlyResult && marksheet.halfYearlyResult.scores.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-3 bg-green-100 p-2 border-2 border-green-300">
                    {marksheet.halfYearlyResult.termName}
                  </h3>
                  <table className="w-full border-2 border-gray-800 mb-2">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border-2 border-gray-800 px-4 py-2 text-left">Subject</th>
                        <th className="border-2 border-gray-800 px-4 py-2 text-center w-32">Marks Obtained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marksheet.halfYearlyResult.scores.map((score, idx) => (
                        <tr key={idx}>
                          <td className="border-2 border-gray-800 px-4 py-2">{score.subject}</td>
                          <td className="border-2 border-gray-800 px-4 py-2 text-center font-semibold">
                            {score.marks}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-yellow-100 font-bold">
                        <td className="border-2 border-gray-800 px-4 py-2">TOTAL</td>
                        <td className="border-2 border-gray-800 px-4 py-2 text-center text-lg">
                          {marksheet.halfYearlyResult.total}/{marksheet.halfYearlyResult.maxMarks}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* Final Results Section */}
              {marksheet.finalResult && marksheet.finalResult.scores.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-3 bg-red-100 p-2 border-2 border-red-300">
                    {marksheet.finalResult.termName}
                  </h3>
                  <table className="w-full border-2 border-gray-800 mb-2">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border-2 border-gray-800 px-4 py-2 text-left">Subject</th>
                        <th className="border-2 border-gray-800 px-4 py-2 text-center w-32">Marks Obtained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marksheet.finalResult.scores.map((score, idx) => (
                        <tr key={idx}>
                          <td className="border-2 border-gray-800 px-4 py-2">{score.subject}</td>
                          <td className="border-2 border-gray-800 px-4 py-2 text-center font-semibold">
                            {score.marks}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-yellow-100 font-bold">
                        <td className="border-2 border-gray-800 px-4 py-2">TOTAL</td>
                        <td className="border-2 border-gray-800 px-4 py-2 text-center text-lg">
                          {marksheet.finalResult.total}/{marksheet.finalResult.maxMarks}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
              
              <div className="mt-6 pt-4 border-t-2 border-gray-300 flex justify-between text-sm text-gray-600">
                <p>Date: {new Date().toLocaleDateString()}</p>
                <div className="text-right">
                  <p>_____________________</p>
                  <p className="mt-1">Principal's Signature</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setView('list')}
              className="mt-6 px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Back to Student List
            </button>
          </div>
        )}
      </div>
    </div>
  );
}