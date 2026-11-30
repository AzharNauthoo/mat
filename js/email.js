// Reads a field's value, or '' if the page's form doesn't have that field.
function getFieldValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}

// Shared by the full reservation form (results.html) and the shorter quote
// forms (luxurytransfer.html, taxi-service.html), which only contain a subset
// of these fields - missing ones are sent as 'N/A' instead of blocking submission.
function sendMailTransfer() {

    let name = getFieldValue('name') || 'N/A';
    let email = getFieldValue('email');
    let phone = getFieldValue('phone-number') || 'N/A';

    const transferSelect = document.getElementById('type_transfer');
    let transferType = transferSelect ? transferSelect.options[transferSelect.selectedIndex].text : '';
    // PAGE_SOURCE_LABEL (set per page before this script loads) tags which page the enquiry came from.
    if (typeof PAGE_SOURCE_LABEL !== 'undefined' && PAGE_SOURCE_LABEL) {
        transferType = transferType ? `${PAGE_SOURCE_LABEL} - ${transferType}` : PAGE_SOURCE_LABEL;
    }
    transferType = transferType || 'N/A';

    let flight = getFieldValue('Flight') || 'N/A';

    // taxi-service.html has a separate pickup field; fold it into the location/hotel param.
    const pickup = getFieldValue('pickup-location');
    let location = getFieldValue('location');
    if (pickup) {
        location = `[Taxi Service] Pickup: ${pickup} | Drop-off: ${location || 'N/A'}`;
    }

    let date = getFieldValue('date');
    let time = getFieldValue('time') || 'N/A';
    let adult = getFieldValue('number_of_adult_passengers') || getFieldValue('number_of_passengers') || 'N/A';
    let children = document.getElementById('number_of_children_passengers') ? getFieldValue('number_of_children_passengers') : 'N/A';
    let babyseat = document.querySelector('input[name="Babyseat"]:checked')?.value || 'N/A';
    let special = getFieldValue('special-requests') || 'N/A';

    let params;

    if (email && date && (pickup || location)) {
        document.getElementById('submitBtn').innerText = "Sending your details...";
    params = {
        name: name,
        email: email,
        phone: phone,
        transferType: transferType,
        flight: flight,
        hotel: location || 'N/A',
        date: date,
        time: time,
        adult: adult,
        children: children,
        extra: special,
        babyseats: babyseat
    };

    const serviceId = "service_4mdvvnl";
    const templateId = "template_19lgqb4";
    
    const submitBtn = document.getElementById('submitBtn');
    const errorMsg = document.getElementById('errorMsg');
    submitBtn.disabled = true;
    errorMsg.textContent = '';

    // The email library is loaded from a CDN; if it was blocked, go straight to the WhatsApp fallback.
    if (typeof emailjs === 'undefined') {
        showSendFailure(params, submitBtn, errorMsg);
        return;
    }

    emailjs.send(serviceId, templateId, params).then(
        () => {
            submitBtn.innerText = "Details successfully sent ✓";
            // thankyou.html counts the Google Ads lead only when this ID is present,
            // so a refresh or a direct visit to the thank-you page is not counted.
            try {
                sessionStorage.setItem('mat_lead_id', 'lead-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));
            } catch (e) { /* storage blocked: the lead is still sent, just not counted */ }
            window.location.href = "thankyou.html";
        },
        () => showSendFailure(params, submitBtn, errorMsg)
    );
}else {
   document.getElementById('errorMsg').innerText = "Please fill in all the required fields";
}

}

// The form could not be sent (network down, email service error or quota).
// Keep the lead: offer WhatsApp with the customer's details already typed in.
function showSendFailure(params, submitBtn, errorMsg) {
    submitBtn.disabled = false;
    submitBtn.innerText = "Try again";

    const lines = [
        "Hello, I would like a quote for an airport transfer.",
        "Name: " + params.name,
        "Transfer: " + params.transferType,
        "Hotel or address: " + params.hotel,
        "Date: " + params.date + " " + (params.time !== 'N/A' ? params.time : ''),
        "Flight: " + params.flight,
        "Passengers: " + params.adult + (params.children !== 'N/A' ? " adults, " + params.children + " children" : ""),
        "Baby seats: " + params.babyseats,
        "Email: " + params.email
    ].filter((line) => !/: N\/A$/.test(line.trim()));
    const waUrl = "https://wa.me/23058264642?text=" + encodeURIComponent(lines.join("\n"));

    errorMsg.textContent = "Sorry, your details didn't send. ";
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Send them to us on WhatsApp instead";
    link.style.fontWeight = "bold";
    errorMsg.appendChild(link);

    if (typeof gtag === 'function') {
        gtag('event', 'form_send_failed', { 'form_page': window.location.pathname });
    }
}
