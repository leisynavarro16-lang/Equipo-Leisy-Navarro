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
    window.dispatchEvent(new CustomEvent("entel-firebase-ready", { detail: { enabled: false } }));
    return;
  }

  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js");
    const { getFirestore, doc, getDoc, onSnapshot, setDoc } = await import("https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js");

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    // Firestore keeps prices shared even if optional Analytics is unavailable.
    window.entelFirebaseSync = {
      enabled: true,
      subscribeAppState(callback, onError) {
        return onSnapshot(doc(db, "entel-shared", "app-state"), (snapshot) => {
          callback(snapshot.exists() ? snapshot.data() : null);
        }, onError);
      },
      loadAppState() {
        return getDoc(doc(db, "entel-shared", "app-state"))
          .then((snapshot) => (snapshot.exists() ? snapshot.data() : null));
      },
      saveAppState(payload) {
        return setDoc(doc(db, "entel-shared", "app-state"), payload, { merge: true });
      },
      subscribeDeliveryOverrides(callback, onError) {
        return onSnapshot(doc(db, "entel-shared", "delivery-overrides"), (snapshot) => {
          const data = snapshot.exists() ? snapshot.data() : null;
          callback(Array.isArray(data?.items) ? data.items : []);
        }, onError);
      },
      saveDeliveryOverrides(items) {
        return setDoc(doc(db, "entel-shared", "delivery-overrides"), { items }, { merge: true });
      },
    };
    window.dispatchEvent(new CustomEvent("entel-firebase-ready", { detail: { enabled: true } }));

    try {
      const { getAnalytics, isSupported } = await import("https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js");
      if (await isSupported()) {
        getAnalytics(app);
      }
    } catch (analyticsError) {
      console.warn("Analytics no se pudo iniciar; la sincronizacion de precios continua disponible.", analyticsError);
    }
  } catch (error) {
    console.warn("Firebase no se pudo iniciar.", error);
    window.dispatchEvent(new CustomEvent("entel-firebase-ready", { detail: { enabled: false, error } }));
  }
}

initFirebase();
