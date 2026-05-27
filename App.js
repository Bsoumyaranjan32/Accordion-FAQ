/*
  App.js
  - Implements the accordion behavior for the FAQ list.
  - Clicking a question opens its answer and closes other open answers.
*/

// Select all FAQ item containers on the page.
let faqItems = document.querySelectorAll(".faq-item");

// Iterate over each .faq-item to attach a click listener to its question.
faqItems.forEach(item => {
    // The visible question element that users click on.
    let question = item.querySelector(".faq-question");

    // When a question is clicked:
    question.addEventListener("click", () => {
        // Close any other open FAQ items by removing the 'active' class.
        faqItems.forEach(i => {
            if (i !== item) {
                i.classList.remove("active");
            }
        });

        // Toggle the clicked item: open it if closed, close it if open.
        // The CSS uses .faq-item.active to expand/collapse the answer.
        item.classList.toggle("active");
    });
});