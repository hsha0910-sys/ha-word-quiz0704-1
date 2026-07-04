// Firebase 설정 파일
// 사용자가 제공한 Firebase Web SDK 설정값이 적용되어 있습니다.

const firebaseConfig = {
  apiKey: "AIzaSyBRVk3htDQqo5BzKH3raUwSQ0HUJerxWlU",
  authDomain: "ha-word-quiz0704.firebaseapp.com",
  databaseURL: "https://ha-word-quiz0704-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ha-word-quiz0704",
  storageBucket: "ha-word-quiz0704.firebasestorage.app",
  messagingSenderId: "605056999523",
  appId: "1:605056999523:web:80e5ac95d8139db5f25856"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
