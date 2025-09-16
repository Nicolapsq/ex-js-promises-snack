// Snack 1
// Ottieni il titolo di un post con una Promise.
// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

function getPostTitle(id) {
    const richiestaTitolo = new Promise((resolve, reject) => {
        axios.get(`https://dummyjson.com/posts/${id}`)
        .then(obj => resolve(obj))
        .catch(reject)
    });
    return richiestaTitolo;
}

getPostTitle(1)
.then(obj => console.log(obj.data.title))
.catch(error => console.error(error))

getPostTitle(2)
.then(obj => console.log(obj.data.title))
.catch(error => console.error(error))

getPostTitle(3)
.then(obj => console.log(obj.data.title))
.catch(error => console.error(error))

// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.

function getPost(id) {
  return new Promise((resolve, reject) => {
    axios
      .get(`https://dummyjson.com/posts/${id}`)
      .then((postObj) => {
        const post = postObj.data;
        axios
          .get(`https://dummyjson.com/users/${post.userId}`)
          .then((userObj) => {
            resolve({ post, user: userObj.data });
          })
          .catch(reject);
      })
      .catch(reject);
  });
}

getPost(1)
  .then((obj) => console.log(obj))
  .catch((error) => console.error(error));

getPost(2)
  .then((obj) => console.log(obj))
  .catch((error) => console.error(error));

getPost(3)
  .then((obj) => console.log(obj))
  .catch((error) => console.error(error));

// Snack 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

function lanciaDado()  {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const numeroDado = Math.floor(Math.random() * 6) + 1;
        console.log("Numero: " + numeroDado);
        if(Math.random() < 0.2) {
            reject("Operazione fallita")
        } else {
            resolve("Il dado è tratto")
        }
    }, 3000)
  });
}

lanciaDado()
  .then((messaggio) => console.log(messaggio))
  .catch((error) => console.error(error))
  .finally(() => "Oprerazione terminata")

//  🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. Se il numero esce due volte di fila, stampa "Incredibile!".

function creaLanciaDado() {
  let ultimoLancio = null; // variabile privata salvata nella closure

  return function () {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const numeroDado = Math.floor(Math.random() * 6) + 1;
        console.log("Numero: " + numeroDado);

        // 20% di probabilità di fallimento
        if (Math.random() < 0.2) {
          reject("Operazione fallita");
        } else {
          if (numeroDado === ultimoLancio) {
            console.log("Incredibile!");
          }
          ultimoLancio = numeroDado; // memorizza l'ultimo numero
          resolve("Il dado è tratto");
        }
      }, 3000);
    });
  };
}

// Uso della HOF
const lanciaDado = creaLanciaDado();

lanciaDado()
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err))
  .finally(() => console.log("---"));

  lanciaDado()
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err))
  .finally(() => console.log("---"));




