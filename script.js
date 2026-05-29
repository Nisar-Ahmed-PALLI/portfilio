// TYPING EFFECT
      const text = [
        "Full-Stack Developer",
        "Web Designer",
        "JavaScript Expert",
        "Freelancer",
      ];

      let count = 0;
      let index = 0;
      let currentText = "";
      let letter = "";

      (function type() {
        if (count === text.length) {
          count = 0;
        }

        currentText = text[count];
        letter = currentText.slice(0, ++index);

        document.getElementById("typing").textContent = letter;

        if (letter.length === currentText.length) {
          count++;
          index = 0;
          setTimeout(type, 1000);
        } else {
          setTimeout(type, 120);
        }
      })();

      // CONTACT MESSAGE
      function sendMessage(e) {
        e.preventDefault();
        alert("Message Sent Successfully!");
      }

      // SCROLL ANIMATION
      const cards = document.querySelectorAll(".card");

      window.addEventListener("scroll", () => {
        cards.forEach((card) => {
          const cardTop = card.getBoundingClientRect().top;

          if (cardTop < window.innerHeight - 100) {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
          }
        });
      });

      cards.forEach((card) => {
        card.style.opacity = 0;
        card.style.transform = "translateY(50px)";
        card.style.transition = "0.6s";
      });


