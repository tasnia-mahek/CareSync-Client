import { auth, database, mongoClient } from "../src/lib/auth.mjs";
import { getRegistrationError } from "../src/lib/auth-policy.mjs";

const password = process.env.DEMO_DOCTOR_PASSWORD;
if (!password) {
  throw new Error("DEMO_DOCTOR_PASSWORD must be set in client/.env.local.");
}

const passwordError = getRegistrationError({
  name: "CareSync Demo Doctor",
  password,
  role: "operator",
});
if (passwordError) {
  throw new Error(`DEMO_DOCTOR_PASSWORD is invalid: ${passwordError}`);
}

const photoUrls = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=500&q=85",
  "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=500&q=85",
];

const candidates = [
  {
    department: "Cardiology",
    doctors: [
      {
        name: "Dr. Farzana Kabir",
        clinic: "Green Life Cardiac Centre",
        location: "Dhaka",
        fee: 1400,
        experience: 10,
        registrationNumber: "DEMO-BMDC-CARD-02",
        bio: "Demonstration profile for a cardiology specialist in Dhaka.",
      },
      {
        name: "Dr. Mahmudul Hasan",
        clinic: "Chattogram Heart Care",
        location: "Chattogram",
        fee: 1200,
        experience: 8,
        registrationNumber: "DEMO-BMDC-CARD-03",
        bio: "Demonstration profile for a cardiology specialist in Chattogram.",
      },
    ],
  },
  {
    department: "Neurology",
    doctors: [
      {
        name: "Dr. Nusrat Jahan",
        clinic: "Ibn Sina Neuro Centre",
        location: "Dhaka",
        fee: 1600,
        experience: 11,
        registrationNumber: "DEMO-BMDC-NEUR-01",
        bio: "Demonstration profile for a neurology specialist in Dhaka.",
      },
      {
        name: "Dr. Samiul Islam",
        clinic: "Parkview Neurology Clinic",
        location: "Sylhet",
        fee: 1300,
        experience: 7,
        registrationNumber: "DEMO-BMDC-NEUR-02",
        bio: "Demonstration profile for a neurology specialist in Sylhet.",
      },
    ],
  },
  {
    department: "Pediatrics",
    doctors: [
      {
        name: "Dr. Tasnim Sultana",
        clinic: "Shishu Hospital & Institute",
        location: "Dhaka",
        fee: 1000,
        experience: 9,
        registrationNumber: "DEMO-BMDC-PED-01",
        bio: "Demonstration profile for a pediatric specialist in Dhaka.",
      },
      {
        name: "Dr. Rafi Ahmed",
        clinic: "Chevron Children's Clinic",
        location: "Chattogram",
        fee: 900,
        experience: 6,
        registrationNumber: "DEMO-BMDC-PED-02",
        bio: "Demonstration profile for a pediatric specialist in Chattogram.",
      },
    ],
  },
  {
    department: "Dermatology",
    doctors: [
      {
        name: "Dr. Samira Rahman",
        clinic: "Popular Skin & Laser Centre",
        location: "Dhaka",
        fee: 1100,
        experience: 8,
        registrationNumber: "DEMO-BMDC-DERM-01",
        bio: "Demonstration profile for a dermatology specialist in Dhaka.",
      },
      {
        name: "Dr. Imran Chowdhury",
        clinic: "Labaid Skin Clinic",
        location: "Rajshahi",
        fee: 950,
        experience: 7,
        registrationNumber: "DEMO-BMDC-DERM-02",
        bio: "Demonstration profile for a dermatology specialist in Rajshahi.",
      },
    ],
  },
  {
    department: "Orthopedics",
    doctors: [
      {
        name: "Dr. Shakib Hossain",
        clinic: "National Orthopedic Hospital",
        location: "Dhaka",
        fee: 1400,
        experience: 12,
        registrationNumber: "DEMO-BMDC-ORTH-01",
        bio: "Demonstration profile for an orthopedic specialist in Dhaka.",
      },
      {
        name: "Dr. Lubna Akter",
        clinic: "Islami Bank Orthopedic Centre",
        location: "Khulna",
        fee: 1200,
        experience: 9,
        registrationNumber: "DEMO-BMDC-ORTH-02",
        bio: "Demonstration profile for an orthopedic specialist in Khulna.",
      },
    ],
  },
  {
    department: "General Medicine",
    doctors: [
      {
        name: "Dr. Ayesha Siddiqua",
        clinic: "Square Primary Care",
        location: "Dhaka",
        fee: 800,
        experience: 10,
        registrationNumber: "DEMO-BMDC-GEN-01",
        bio: "Demonstration profile for a general medicine specialist in Dhaka.",
      },
      {
        name: "Dr. Tanvir Mahmud",
        clinic: "Popular Diagnostic Centre",
        location: "Barishal",
        fee: 700,
        experience: 6,
        registrationNumber: "DEMO-BMDC-GEN-02",
        bio: "Demonstration profile for a general medicine specialist in Barishal.",
      },
    ],
  },
];

function userIdFor(user) {
  const id = String(user.id ?? user._id);
  if (!/^[a-f\d]{24}$/i.test(id)) {
    throw new Error(`Demo doctor account ${user.email} has an unsupported database ID.`);
  }
  return id;
}

async function ensureDoctorAccount(doctor, department, photoUrl, index) {
  const email = `demo.doctor.${String(index + 1).padStart(2, "0")}@caresync.com`;
  let user = await database.collection("user").findOne({ email });

  if (!user) {
    const result = await auth.api.signUpEmail({
      body: {
        name: doctor.name,
        email,
        password,
        image: photoUrl,
        role: "operator",
      },
    });
    user = result.user;
  }

  if (user.role !== "operator") {
    throw new Error(`Demo doctor account ${email} exists but is not an operator.`);
  }

  const userId = userIdFor(user);
  const now = new Date();
  const profile = {
    userId,
    operatorName: doctor.name,
    operatorEmail: email,
    photoUrl,
    department,
    clinic: doctor.clinic,
    location: doctor.location,
    fee: doctor.fee,
    experience: doctor.experience,
    bio: doctor.bio,
    registrationNumber: doctor.registrationNumber,
    licenseDocumentUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    status: "approved",
    verified: true,
    updatedAt: now,
  };

  await database.collection("doctor_profiles").updateOne(
    { userId },
    {
      $set: profile,
      $setOnInsert: { createdAt: now },
    },
    { upsert: true },
  );

  return email;
}

async function syncExistingDemoAccounts() {
  let index = 0;
  for (const group of candidates) {
    for (const doctor of group.doctors) {
      const email = `demo.doctor.${String(index + 1).padStart(2, "0")}@caresync.com`;
      const user = await database.collection("user").findOne({ email });
      if (user) {
        await ensureDoctorAccount(
          doctor,
          group.department,
          photoUrls[index],
          index,
        );
      }
      index += 1;
    }
  }
}

try {
  const profiles = database.collection("doctor_profiles");
  await Promise.all([
    profiles.createIndex({ userId: 1 }, { unique: true }),
    database
      .collection("user")
      .createIndex({ email: 1 }, { name: "user_email_uidx", unique: true }),
  ]);

  await syncExistingDemoAccounts();

  let created = 0;
  for (const group of candidates) {
    const verifiedCount = await profiles.countDocuments({
      department: group.department,
      status: "approved",
      verified: true,
    });
    if (verifiedCount > 2) {
      throw new Error(
        `${group.department} already has more than two verified profiles; no doctors were added for this department.`,
      );
    }

    for (let index = 0; index < 2 - verifiedCount; index += 1) {
      const doctor = group.doctors[index];
      const accountIndex = candidates
        .slice(0, candidates.indexOf(group))
        .reduce((total, previous) => total + previous.doctors.length, 0) + index;
      await ensureDoctorAccount(
        doctor,
        group.department,
        photoUrls[accountIndex],
        accountIndex,
      );
      created += 1;
    }
  }

  const finalCounts = await profiles
    .aggregate([
      { $match: { status: "approved", verified: true } },
      { $group: { _id: "$department", total: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ])
    .toArray();
  console.log(
    `Doctor seed complete. Added ${created} profiles; verified counts: ${finalCounts
      .map(({ _id, total }) => `${_id}=${total}`)
      .join(", ")}.`,
  );
} finally {
  await mongoClient.close();
}
