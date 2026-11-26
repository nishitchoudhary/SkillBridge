
import { useState } from 'react';
import { Link } from 'react-router-dom';

function getUsers() {
  return JSON.parse(
    localStorage.getItem('skillbridgeUsers') || '[]'
  );
}

function getCurrentUser() {
  return JSON.parse(
    localStorage.getItem('skillbridgeCurrentUser') || 'null'
  );
}

function Dashboard() {
  const [currentUser, setCurrentUser] = useState(getCurrentUser);
  const [users, setUsers] = useState(getUsers);

  const [mySkills, setMySkills] = useState(() => {
    const user = getCurrentUser();
    const allUsers = getUsers();

    const savedUser = allUsers.find(
      account => account.email === user?.email
    );

    if (savedUser) {
      return {
        teach: savedUser.teach || [],
        learn: savedUser.learn || []
      };
    }

    return JSON.parse(
      localStorage.getItem('skillbridgeSkills') ||
      '{"teach":[],"learn":[]}'
    );
  });

  const [teachSkill, setTeachSkill] = useState('');
  const [learnSkill, setLearnSkill] = useState('');

  function saveUsers(updatedUsers) {
    setUsers(updatedUsers);

    localStorage.setItem(
      'skillbridgeUsers',
      JSON.stringify(updatedUsers)
    );
  }

  function saveSkills(updatedSkills) {
    setMySkills(updatedSkills);

    localStorage.setItem(
      'skillbridgeSkills',
      JSON.stringify(updatedSkills)
    );

    if (!currentUser) return;

    const updatedUsers = users.map(user =>
      user.email === currentUser.email
        ? {
            ...user,
            teach: updatedSkills.teach,
            learn: updatedSkills.learn
          }
        : user
    );

    saveUsers(updatedUsers);
  }

  function addTeachSkill(event) {
    event.preventDefault();

    const skill = teachSkill.trim();

    if (!skill) return;

    const updatedSkills = {
      ...mySkills,
      teach: [...mySkills.teach, skill]
    };

    saveSkills(updatedSkills);
    setTeachSkill('');
  }

  function addLearnSkill(event) {
    event.preventDefault();

    const skill = learnSkill.trim();

    if (!skill) return;

    const updatedSkills = {
      ...mySkills,
      learn: [...mySkills.learn, skill]
    };

    saveSkills(updatedSkills);
    setLearnSkill('');
  }

  function removeTeachSkill(index) {
    const updatedSkills = {
      ...mySkills,
      teach: mySkills.teach.filter(
        (_, i) => i !== index
      )
    };

    saveSkills(updatedSkills);
  }

  function removeLearnSkill(index) {
    const updatedSkills = {
      ...mySkills,
      learn: mySkills.learn.filter(
        (_, i) => i !== index
      )
    };

    saveSkills(updatedSkills);
  }

  function sendRequest(studentEmail, skill) {
    if (!currentUser) {
      alert('Please log in first.');
      return;
    }

    let requestAlreadySent = false;

    const updatedUsers = users.map(user => {
      if (user.email !== studentEmail) {
        return user;
      }

      const requests = user.requests || [];

      requestAlreadySent = requests.some(
        request =>
          request.fromEmail === currentUser.email &&
          request.skill === skill
      );

      if (requestAlreadySent) {
        return user;
      }

      return {
        ...user,
        requests: [
          ...requests,
          {
            fromName: currentUser.name,
            fromEmail: currentUser.email,
            skill,
            status: 'Pending'
          }
        ]
      };
    });

    if (requestAlreadySent) {
      alert('You have already requested this skill.');
      return;
    }

    saveUsers(updatedUsers);
    alert('Learning request sent!');
  }

  function updateRequest(requestIndex, newStatus) {
    if (!currentUser) return;

    const updatedUsers = users.map(user => {
      if (user.email !== currentUser.email) {
        return user;
      }

      const updatedRequests = (user.requests || []).map(
        (request, index) =>
          index === requestIndex
            ? { ...request, status: newStatus }
            : request
      );

      return {
        ...user,
        requests: updatedRequests
      };
    });

    saveUsers(updatedUsers);
    alert(`Request ${newStatus.toLowerCase()}!`);
  }

  function logout() {
    localStorage.removeItem('skillbridgeCurrentUser');
    window.location.href = '/login';
  }

  const otherStudents = users.filter(
    student => student.email !== currentUser?.email
  );

  const myAccount = users.find(
    user => user.email === currentUser?.email
  );

  const incomingRequests = myAccount?.requests || [];

  const sentRequests = users.flatMap(student =>
  (student.requests || [])
    .filter(
      request =>
        request.fromEmail === currentUser?.email
    )
    .map(request => ({
      ...request,
      toName: student.name,
      toEmail: student.email
    }))
);

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>SkillBridge</h2>

        <div>
          <Link to="/">Home</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <section className="dashboard-welcome">
        <h1>
          Welcome, {currentUser?.name || 'Student'}!
        </h1>

        <p>
          Share your skills and discover new things to learn.
        </p>
      </section>

      <section className="dashboard-section">
        <h2>Skills I Can Teach</h2>

        <form
          onSubmit={addTeachSkill}
          className="skill-form"
        >
          <input
            type="text"
            placeholder="Enter a skill you can teach"
            value={teachSkill}
            onChange={event =>
              setTeachSkill(event.target.value)
            }
          />

          <button type="submit">Add Skill</button>
        </form>

        <div className="skill-list">
          {mySkills.teach.map((skill, index) => (
            <span className="skill-tag" key={index}>
              {skill}

              <button
                type="button"
                onClick={() => removeTeachSkill(index)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Skills I Want to Learn</h2>

        <form
          onSubmit={addLearnSkill}
          className="skill-form"
        >
          <input
            type="text"
            placeholder="Enter a skill you want to learn"
            value={learnSkill}
            onChange={event =>
              setLearnSkill(event.target.value)
            }
          />

          <button type="submit">Add Skill</button>
        </form>

        <div className="skill-list">
          {mySkills.learn.map((skill, index) => (
            <span
              className="skill-tag learning-tag"
              key={index}
            >
              {skill}

              <button
                type="button"
                onClick={() => removeLearnSkill(index)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>My Skill Summary</h2>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h2>{mySkills.teach.length}</h2>
            <p>Skills I Teach</p>
          </div>

          <div className="stat-card">
            <h2>{mySkills.learn.length}</h2>
            <p>Skills I Want to Learn</p>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Discover Students</h2>

        <p>Find students who can teach you new skills.</p>

        {otherStudents.length === 0 ? (
          <p>No other students registered yet.</p>
        ) : (
          <div className="student-list">
            {otherStudents.map(student => (
              <div
                className="student-card"
                key={student.email}
              >
                <h3>{student.name}</h3>
                <p>{student.email}</p>

                <p><strong>Can teach:</strong></p>

                <div className="skill-list">
                  {(student.teach || []).length === 0 ? (
                    <p>No skills added yet</p>
                  ) : (
                    student.teach.map((skill, index) => (
                      <span
                        className="skill-tag"
                        key={index}
                      >
                        {skill}
                      </span>
                    ))
                  )}
                </div>

                <p><strong>Wants to learn:</strong></p>

                <div className="skill-list">
                  {(student.learn || []).length === 0 ? (
                    <p>No skills added yet</p>
                  ) : (
                    student.learn.map((skill, index) => (
                      <span
                        className="skill-tag learning-tag"
                        key={index}
                      >
                        {skill}
                      </span>
                    ))
                  )}
                </div>

                {(student.teach || []).map(
                  (skill, index) => (
                    <button
                      className="request-button"
                      key={index}
                      onClick={() =>
                        sendRequest(student.email, skill)
                      }
                    >
                      Request to Learn {skill}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2>Incoming Learning Requests</h2>

        {incomingRequests.length === 0 ? (
          <p>No learning requests received yet.</p>
        ) : (
          incomingRequests.map((request, index) => (
            <div className="student-card" key={index}>
              <h3>{request.fromName}</h3>

              <p>
                wants to learn <strong>{request.skill}</strong>
              </p>

              <p>Status: {request.status}</p>

              {request.status === 'Pending' && (
                <div>
                  <button
                    className="request-button"
                    onClick={() =>
                      updateRequest(index, 'Accepted')
                    }
                  >
                    Accept
                  </button>

                  <button
                    className="request-button"
                    onClick={() =>
                      updateRequest(index, 'Rejected')
                    }
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </section>
      <section className="dashboard-section">
  <h2>My Sent Requests</h2>

  {sentRequests.length === 0 ? (
    <p>You haven't sent any learning requests yet.</p>
  ) : (
    sentRequests.map((request, index) => (
      <div className="student-card" key={index}>
        <h3>{request.toName}</h3>

        <p>
          You requested to learn <strong>{request.skill}</strong>
        </p>

        <p>
          Status: <strong>{request.status}</strong>
        </p>
      </div>
    ))
  )}
</section>
    </div>
  );
}

export default Dashboard;
