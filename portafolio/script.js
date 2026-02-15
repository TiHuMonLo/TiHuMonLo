    document.getElementById('contactForm').addEventListener('submit', function(e) {
                  e.preventDefault();
                  const contact = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                  };
                  let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
                  contacts.push(contact);
                  localStorage.setItem('contacts', JSON.stringify(contacts));
                  this.reset();
                  alert('¡Mensaje guardado en localStorage!');
                });

                