const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");


    question.addEventListener("click", () => {

        // Check whether the clicked item is already open
        const isActive = item.classList.contains("active");


        // Close all FAQ items
        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

            faq.querySelector(".faq-question").setAttribute(
                "aria-expanded",
                "false"
            );

        });


        // Open clicked item if it was previously closed
        if (!isActive) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

});