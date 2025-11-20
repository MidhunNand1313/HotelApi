 $(document).ready(function() {
            // Set default dates (today and tomorrow)
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            $('#checkInDate').val(today.toISOString().split('T')[0]);
            $('#checkOutDate').val(tomorrow.toISOString().split('T')[0]);

            // Random name generator
            const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Mary', 'William', 'Patricia', 'Richard', 'Jennifer', 'Thomas', 'Linda'];
            const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Taylor', 'Thomas'];

            function getRandomName() {
                const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
                const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
                return { firstName, lastName };
            }

            function getRandomPhone() {
                return '9' + Math.floor(Math.random() * 900000000 + 100000000);
            }

            function getRandomEmail(firstName, lastName) {
                return `${firstName.toLowerCase()}.${lastName.toLowerCase()}${Math.floor(Math.random() * 999)}@yopmail.com`;
            }

            function getRandomAge(isChild) {
                return isChild ? Math.floor(Math.random() * 10 + 3).toString() : Math.floor(Math.random() * 45 + 18).toString();
            }

            function generateCustomers(adults, children) {
                const customers = [];
                
                // Generate adults
                for (let i = 0; i < adults; i++) {
                    const name = getRandomName();
                    const customer = {
                        title: i % 2 === 0 ? "MR" : "MRS",
                        firstName: name.firstName,
                        lastName: name.lastName,
                        fullName: `${name.firstName} ${name.lastName}`,
                        contactNumber: getRandomPhone(),
                        email: getRandomEmail(name.firstName, name.lastName),
                        confirmationNumber: "",
                        type: "AD",
                        age: getRandomAge(false),
                        isLeadPax: i === 0
                    };
                    customers.push(customer);
                }

                // Generate children
                for (let i = 0; i < children; i++) {
                    const name = getRandomName();
                    const customer = {
                        title: "MSTR",
                        firstName: name.firstName,
                        lastName: name.lastName,
                        fullName: `${name.firstName} ${name.lastName}`,
                        contactNumber: getRandomPhone(),
                        email: getRandomEmail(name.firstName, name.lastName),
                        confirmationNumber: "",
                        type: "CH",
                        age: getRandomAge(true),
                        isLeadPax: false
                    };
                    customers.push(customer);
                }

                return customers;
            }

            // Check Availability
            $('#checkAvailability').click(function() {
                if (!$('#bookingForm')[0].checkValidity()) {
                    $('#bookingForm')[0].reportValidity();
                    return;
                }

                const availabilityRequest = {
                    hotelId: parseInt($('#hotelId').val()),
                    sessionId: $('#sessionId').val(),
                    checkInDate: $('#checkInDate').val(),
                    checkOutDate: $('#checkOutDate').val(),
                    requestToken: $('#requestToken').val()
                };

                $('#availabilityResult').html('<div class="loading">Generating availability request...</div>');
                
                setTimeout(() => {
                    $('#availabilityResult').html(`<pre>${JSON.stringify(availabilityRequest, null, 2)}</pre>`);
                }, 300);
            });

            // Make Booking
            $('#makeBooking').click(function() {
                if (!$('#bookingForm')[0].checkValidity()) {
                    $('#bookingForm')[0].reportValidity();
                    return;
                }

                const adults = parseInt($('#adults').val());
                const children = parseInt($('#children').val());
                const customers = generateCustomers(adults, children);

                const bookingRequest = {
                    sessionId: $('#sessionId').val(),
                    finalSellingAmount: parseFloat($('#finalAmount').val()),
                    specialRequests: [
                        {
                            roomNo: 0,
                            specialRequestId: "",
                            specialRequestContent: ""
                        }
                    ],
                    listOfCustomers: customers,
                    HotelId: $('#hotelId').val(),
                    checkInDate: $('#checkInDate').val(),
                    checkOutDate: $('#checkOutDate').val(),
                    requestToken: $('#requestToken').val(),
                    loyaltyId: Array(customers.length).fill(null),
                    memberId: Array(customers.length).fill(null),
                    programId: Array(customers.length).fill(null)
                };

                $('#bookingResult').html('<div class="loading">Generating booking request...</div>');
                
                setTimeout(() => {
                    $('#bookingResult').html(`<pre>${JSON.stringify(bookingRequest, null, 2)}</pre>`);
                }, 300);
            });

            // Clear Results
            $('#clearResults').click(function() {
                $('#availabilityResult').html('<div class="empty-state">No availability check performed yet</div>');
                $('#bookingResult').html('<div class="empty-state">No booking created yet</div>');
            });

            // Copy functionality
            let availabilityData = null;
            let bookingData = null;

            function attachCopyHandler() {
                // Copy Availability
                $('#copyAvailability').off('click').click(function() {
                    if (availabilityData) {
                        const text = JSON.stringify(availabilityData, null, 2);
                        navigator.clipboard.writeText(text).then(() => {
                            const icon = $(this);
                            icon.addClass('copied');
                            icon.append('<span class="copy-msg">Copied!</span>');
                            setTimeout(() => {
                                icon.removeClass('copied');
                                icon.find('.copy-msg').remove();
                            }, 2000);
                        });
                    }
                });

                // Copy Booking
                $('#copyBooking').off('click').click(function() {
                    if (bookingData) {
                        const text = JSON.stringify(bookingData, null, 2);
                        navigator.clipboard.writeText(text).then(() => {
                            const icon = $(this);
                            icon.addClass('copied');
                            icon.append('<span class="copy-msg">Copied!</span>');
                            setTimeout(() => {
                                icon.removeClass('copied');
                                icon.find('.copy-msg').remove();
                            }, 2000);
                        });
                    }
                });
            }

            // Store data when generated
            $('#checkAvailability').click(function() {
                if (!$('#bookingForm')[0].checkValidity()) {
                    $('#bookingForm')[0].reportValidity();
                    return;
                }

                availabilityData = {
                    hotelId: parseInt($('#hotelId').val()),
                    sessionId: $('#sessionId').val(),
                    checkInDate: $('#checkInDate').val(),
                    checkOutDate: $('#checkOutDate').val(),
                    requestToken: $('#requestToken').val()
                };

                $('#availabilityResult').html('<div class="loading">Generating availability request...</div>');
                
                setTimeout(() => {
                    $('#availabilityResult').html(`<div class="copy-icon" id="copyAvailability">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                        </svg>
                    </div><pre>${JSON.stringify(availabilityData, null, 2)}</pre>`);
                    attachCopyHandler();
                }, 300);
            });

            $('#makeBooking').click(function() {
                if (!$('#bookingForm')[0].checkValidity()) {
                    $('#bookingForm')[0].reportValidity();
                    return;
                }

                const adults = parseInt($('#adults').val());
                const children = parseInt($('#children').val());
                const customers = generateCustomers(adults, children);

                bookingData = {
                    sessionId: $('#sessionId').val(),
                    finalSellingAmount: parseFloat($('#finalAmount').val()),
                    specialRequests: [
                        {
                            roomNo: 0,
                            specialRequestId: "",
                            specialRequestContent: ""
                        }
                    ],
                    listOfCustomers: customers,
                    HotelId: $('#hotelId').val(),
                    checkInDate: $('#checkInDate').val(),
                    checkOutDate: $('#checkOutDate').val(),
                    requestToken: $('#requestToken').val(),
                    loyaltyId: Array(customers.length).fill(null),
                    memberId: Array(customers.length).fill(null),
                    programId: Array(customers.length).fill(null)
                };

                $('#bookingResult').html('<div class="loading">Generating booking request...</div>');
                
                setTimeout(() => {
                    $('#bookingResult').html(`<div class="copy-icon" id="copyBooking">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                        </svg>
                    </div><pre>${JSON.stringify(bookingData, null, 2)}</pre>`);
                    attachCopyHandler();
                }, 300);
            });
        });