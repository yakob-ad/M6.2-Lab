  function showSelected() {
    const radios = document.querySelectorAll('input[name="choice"]');
    let selected = null;

    radios.forEach((radio) => {
      if (radio.checked) {
        selected = radio.value;
      }
    });

    if (selected) {
      alert("You selected: " + selected);
    } else {
      alert("Please select an option.");
    }
  }