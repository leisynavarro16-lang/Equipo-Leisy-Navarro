const firebaseConfig = {
  apiKey: "AIzaSyBCpQv0-sQSGJ9IjCn3JBx1OfrgcjYHMOc",
  authDomain: "minimarket-fded9.firebaseapp.com",
  projectId: "minimarket-fded9",
  storageBucket: "minimarket-fded9.firebasestorage.app",
  messagingSenderId: "819166592120",
  appId: "1:819166592120:web:68a33db10c7c4798d2018d",
  measurementId: "G-74M4H9BRSL",
};

async function initFirebase() {
  const isLocalFile = window.location.protocol === "file:";
  if (isLocalFile) {
    return;
  }

  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js");
    const { getAnalytics, isSupported } = await import("https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js");

    const app = initializeApp(firebaseConfig);
    const analyticsSupported = await isSupported();

    if (analyticsSupported) {
      getAnalytics(app);
    }
  } catch (error) {
    console.warn("Firebase no se pudo iniciar.", error);
  }
}

initFirebase();
