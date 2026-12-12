# Week 2 Day 1 Exercise

Open this folder in VS Code and serve the HTML files with Live Server. You can also run `python3 -m http.server 8000` from this folder and open the demos at `http://localhost:8000/demo1.html` through `demo4.html`. The examples load React and Babel from a CDN.

## Demo 1 · Controlled name field

The name comes from React state. Submit the form to display that name in an alert.

![Controlled name form](screenshots/demo1-name-form.png)

## Demo 2 · Reservation fields

The checkbox and guest count share one change handler. The screenshot shows the checkbox cleared and the guest count updated to four.

![Reservation form after changing both fields](screenshots/demo2-reservation.png)

## Demo 3 · Uncontrolled name field

The form reads the input through a React ref when submitted.

![Uncontrolled name form](screenshots/demo3-name-form.png)

## Demo 4 · File picker

The form reads the selected file through a React ref and displays its name on submit. The file stays on the device.

![File picker with a sample file selected](screenshots/demo4-file-picker.png)
