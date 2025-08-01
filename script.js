// CREATED BY AALOK & HARJEET

const pyqs = {
  cse: {
    1: {
      "Mathematics 1": [
        { title: "Maths - 2024", link: "https://drive.google.com/file/d/1rJr4sgf9EkgqFQupHE_IAYDtbLqG8kcm/view?usp=drivesdk " }
      ],
      "Chemistry": [
        { title: "Chemistry - 2024", link: "https://drive.google.com/file/d/1KNLRhYGctv73HtpnwKn8eGsK3AxgOS37/view?usp=drivesdk" }
      ],
      "BME": [
        { title: "BME - 2024", link: "https://drive.google.com/file/d/1-jV10h8SOwRRvJwATyftXdtgsowufuRO/view?usp=drivesdk" }
      ],
      "Engineering Mechanics": [
        { title: "EM - 2024", link: "https://drive.google.com/file/d/1zK-khfSyA98seiOUk1kKs53JJBLafaHv/view?usp=drivesdk" }
      ],
      "C Programming": [
        { title: "C - 2024", link: "https://drive.google.com/file/d/1sWcdycNpoDpL-4ljuf0WJzwRwBrVh3hC/view?usp=drivesdk" }
      ],
      "Enviornment": [
        { title: "Enviornment - 2024", link: "https://drive.google.com/file/d/1jW2jKDKxhvgAqffEoEsQ2nO9rJ4SJYKH/view?usp=drivesdk" }
      ],
    },
    2: {
      "Mathematics 2": [
        { title: "Maths - 2024", link: "https://drive.google.com/file/d/1XXR1mOiwT3UQv0oDWrC3hwbPn-mKpyTL/view?usp=drivesdk" }
      ],
      "Physics": [
        { title: "Physics - 2024", link: "https://drive.google.com/file/d/1pLl2aPnJ_Vyanzk-NqQM7xTDWEOMmTFJ/view?usp=drivesdk" }
      ],
      "Basic Electronics": [
        { title: "BE - 2024", link: "https://drive.google.com/file/d/1J3dPKCZxNxSBe9Vp8I3HqgvulOZk6vSY/view?usp=drivesdk" }
      ],
      "Basic Electrical Engineering": [
        { title: "BEE - 2024", link: "https://drive.google.com/file/d/1EgHlQWKPjLE6prI1W89pU3Bv-iPwdk32/view?usp=drivesdk" }
      ],
      "FIT": [
        { title: "FIT - 2024", link: "https://drive.google.com/file/d/19I35s9e01k_m_MfKcfGntm6zvNCYQjbi/view?usp=drivesdk" }
      ],
      "LSPD": [
        { title: "LSPD - 2024", link: "https://drive.google.com/file/d/1xH2YTLslpo-AJ7rGHJSFW_yCOpNs7CfB/view?usp=drivesdk" }
      ]
    }
  },
  ece: {
    1: {
      "Mathematics 1": [
        { title: "Maths - 2024", link: "https://drive.google.com/file/d/1rJr4sgf9EkgqFQupHE_IAYDtbLqG8kcm/view?usp=drivesdk" }
      ],
      "Physics": [
        { title: "Physics - 2024", link: "https://drive.google.com/file/d/1UzScBe0pAu1rhsaRcf1FIeK9TSdj-sr0/view?usp=drivesdk" }
      ],
      "FIT": [
        { title: "FIT - 2024", link: "https://drive.google.com/file/d/1KCbG3Ttg0J-5SK75hbsVaLNu1LVcVi9A/view?usp=drivesdk" }
      ],
      "Basic Electronics": [
        { title: "BE - 2023", link: "https://drive.google.com/file/d/1LTml9rw1zMCdzpsGKgIv36IdzfvcLAhr/view?usp=drivesdk" }
      ],
      "Basic Electrical Engineering": [
        { title: "BEE - 2024", link: "https://drive.google.com/file/d/1vUsfL47AXckAy2ecU7cpyx4BKXYbe0Np/view?usp=drivesdk" }
      ],
      "Enviornment": [
        { title: "Enviornment - 2024", link: "https://drive.google.com/file/d/1jW2jKDKxhvgAqffEoEsQ2nO9rJ4SJYKH/view?usp=drivesdk" }
      ],
    },
    2: {
      "Mathematics 2": [
        { title: "Maths - 2024", link: "https://drive.google.com/file/d/1XXR1mOiwT3UQv0oDWrC3hwbPn-mKpyTL/view?usp=drivesdk" }
      ],
      "Chemistry": [
        { title: "Chemistry - 2024", link: "https://drive.google.com/file/d/10HZxBSmmZDRv5zWjx6nyhRyzf5i5wiCU/view?usp=drivesdk" }
      ],
      "BME": [
        { title: "BME - 2024", link: "https://drive.google.com/file/d/1UDPMao_edR_3JPYeQgv2ZADwDbsu_-E4/view?usp=drivesdk" }
      ],
      "Engineering Mechanics": [
        { title: "EM - 2024", link: "https://drive.google.com/file/d/1oS3RIyLeOmM5NT75sKOqzaqfhOy5ez2I/view?usp=drivesdk" }
      ],
      "C Programming": [
        { title: "C - 2024", link: "https://drive.google.com/file/d/1YwsrGJoTj3HxolYM_-mnkM0cb-UX1Ebl/view?usp=drivesdk" }
      ],
      "LSPD": [
        { title: "LSPD - 2024", link: "https://drive.google.com/file/d/1xH2YTLslpo-AJ7rGHJSFW_yCOpNs7CfB/view?usp=drivesdk" }
      ],
    }
  },

  it: null,
  me: null,
  ie: null

};
pyqs.it = pyqs.cse;
pyqs.me = pyqs.ece;
pyqs.ie = pyqs.ece;

const branchSelect = document.getElementById('branch');
const semesterSelect = document.getElementById('semester');
const subjectSelect = document.getElementById('subject');
const pyqList = document.getElementById('pyqList');

function loadSubjects() {
  const branch = branchSelect.value;
  const semester = semesterSelect.value;

  subjectSelect.innerHTML = '<option value="">-- Choose Subject --</option>';
  pyqList.innerHTML = '';

  if (pyqs[branch] && pyqs[branch][semester]) {
    const subjects = Object.keys(pyqs[branch][semester]);
    subjects.forEach(subject => {
      const option = document.createElement('option');
      option.value = subject;
      option.textContent = subject;
      subjectSelect.appendChild(option);
    });
  }
}

function loadPYQs() {
  const branch = branchSelect.value;
  const semester = semesterSelect.value;
  const subject = subjectSelect.value;

  pyqList.innerHTML = '';

  if (
    pyqs[branch] &&
    pyqs[branch][semester] &&
    pyqs[branch][semester][subject]
  ) {
    pyqs[branch][semester][subject].forEach(q => {
      const div = document.createElement('div');
      div.className = 'pyq-item';
      div.innerHTML = `<a href="${q.link}" target="_blank">${q.title}</a>`;
      pyqList.appendChild(div);
    });
  } else {
    pyqList.innerHTML = '<div class="no-pyqs">No PYQs found for this selection.</div>';
  }
}

branchSelect.addEventListener('change', loadSubjects);
semesterSelect.addEventListener('change', loadSubjects);
subjectSelect.addEventListener('change', loadPYQs);
