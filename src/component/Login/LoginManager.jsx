// import firebase from 'firebase/app';
// import * as firebase from "firebase/app"
import firebase from 'firebase/compat/app'; //v9
import 'firebase/compat/auth'; //v9
// import "firebase/auth";
import firebaseConfig from "../../firebaseBaseConfig";
import {jwtDecode }from "jwt-decode";
import userImg from '../../Assets/s6.png';

if(!firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
}

const setToken = () => {
localStorage.setItem('token', "idToken");
  //firebase.auth().currentUser.getIdToken(true)
  //.then(function(idToken) {
    localStorage.setItem('token', "data.token");
 // })
}

export const loginWithProvider = (provider) => {
    return firebase.auth().signInWithPopup(provider)
    .then( res => {
        setToken();
        return handleResponse(res);
    }).catch( error  => {
        const message = {
          error: error.message
        }
        return message;
    });
};

export const createAccount = (email, password) => {
    return firebase.auth().createUserWithEmailAndPassword(email, password)
    .then( res => {
      setToken();
      return handleResponse(res);
    })
    .catch( error  => {
      const message = {
        error: error.message
      }
      return message;
    });
}

// Function to log in with email and password using REST API
export const loginWithEmail = (email, password) => {
    // Create the request body
    console.log("Inside new loginemail");
    const requestBody = {
        userName: email,
        password: password
    };

    // Send POST request to the REST API
    return fetch('http://localhost:8080/isValidUser', { // Replace with your actual API endpoint
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    })
    .then(response => {
        // Check if the response is successful
        if (!response.ok) {
            throw new Error('Failed to authenticate');
        }
         console.log("shamsher inside reposne");
        return response.json(); // Parse JSON response
    })
    .then(data => {
    console.log("shamsher inside successful");
        // Handle successful authentication
        setToken("data.token"); // Assuming token is returned in data.token
        return handleResponse(data); // Process the user info from the response
    })
    .catch(error => {
        // Handle errors
        return { error: error.message };
    });
}


/*export const loginWithEmail = (email, password) =>{


  return firebase.auth().signInWithEmailAndPassword(email, password)
  .then( res => {
    setToken();
    return handleResponse(res);
  })
  .catch( error => {
      const message = {
      error: error.message
      }
      return message;
  });
}*/

export const loginWithEmail_custom = (email, password) => {
  const requestBody = {
    userName: email,
    password: password
  };

 console.log("data verification from database");
  return  fetch('http://localhost:8081/isValidUser', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to authenticate');
    }
    console.log("reposne::>"+response.json());
    return response.json();
  })
  .then(data => {
    // Handle successful authentication response
    console.log("data response:"+data);
    setToken("data.token");
    return handleResponse(data);
  })
  .catch(error => {
    // Handle errors
    const message = {
      error: error.message
    };
    return message;
  });
}

const defaultName = (str) => {
  let myStr = str
  let firstWord = myStr.substring(0, 4)
  return firstWord;
}

const handleResponse = (res) => {
console.log("came........................");
//  const {displayName, email, photoURL} = res.user;
//const displayName ="shamsher";
//const email="Shamsherdemo@gmail.com";
//const photoURL ="http://localhost:8080/photoURL";
  const userInfo = {
    isSignedIn: true,
    name: 'displayName' || defaultName('shamsherdemo@gmail.com'),
    email: 'shamsherdemo@gmail.com',
    img: 'photoURL' || 'userImg',
  }

  console.log("user info final:"+userInfo);
  return userInfo;
}

export const getDecodedUser = () => {
  /*const token = localStorage.getItem('token');
  if (!token) {
      return {};
  }
  const { name, picture, email } = jwtDecode(token);*/
  const decodedUser = {
         isSignedIn: true,
          name: 'displayName' || defaultName('shamsherdemo@gmail.com'),
          email: 'shamsherdemo@gmail.com',
          img: 'photoURL' || 'userImg',
  }
  return decodedUser;
}

export const handleSignOut = () => {
  return firebase.auth().signOut()
    .then(() => {
        localStorage.removeItem('token');
        const signedOutUser = {
            isSignedIn: false,
            name: '',
            email: '',
            img: ''
        }
        return signedOutUser;
      })
}
