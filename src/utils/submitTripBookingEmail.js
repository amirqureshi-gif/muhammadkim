const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

/**
 * Sends the Attractions "Book Your Trip" form to your inbox via Web3Forms.
 * Set REACT_APP_WEB3FORMS_ACCESS_KEY and register your email at https://web3forms.com
 */
export async function submitTripBookingEmail(formData, accessKey) {
  const payload = {
    access_key: accessKey,
    subject: 'New trip booking — MuhammadKimCar (Attractions)',
    from_name: formData.fullName,
    email: formData.email,
    replyto: formData.email,
    phone: formData.phone,
    pickup_address: formData.pickupAddress,
    pickup_date: formData.pickupDate,
    pickup_time: formData.pickupTime,
    dropoff_address: formData.dropOffAddress,
    message: formData.message?.trim() || '(no message)',
  };

  const res = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    const msg =
      (typeof data.message === 'string' && data.message) ||
      'Could not send your booking. Please try again or call us.';
    throw new Error(msg);
  }
  return data;
}
