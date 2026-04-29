// function onSignIn() {
//     window.location.href = "dashboard.html";
// }

function googleBtn() {
    Swal.fire({
        title: "Google Sign Up - Coming Soon!",
        text: "This feature will be available soon",
        icon: "info",
        confirmButtonColor: "#05023d",
        draggable: true
    })
}

function linkedInBtn() {
    Swal.fire({
        title: "    LinkedIn Sign Up - Coming Soon!",
        text: "This feature will be available soon",
        icon: "info",
        confirmButtonColor: "#05023d",
        draggable: true
    })
}


function userInformation() {
    var fullName = document.getElementById("fullName").value;
    var fName = document.getElementById("fName").value;
    var doB = document.getElementById("doB").value;
    //gender
    //status
    var nationality = document.getElementById("nationality").value;
    var email = document.getElementById("email").value;
    var tele = document.getElementById("tele").value;
    var address = document.getElementById("address").value;
    var summary = document.getElementById("summary").value;
    var edu1 = document.getElementById("edu1").value;
    var ins1 = document.getElementById("ins1").value;
    var year1 = document.getElementById("year1").value;
    var grade1 = document.getElementById("grade1").value;
    var edu2 = document.getElementById("edu2").value;
    var ins2 = document.getElementById("ins2").value;
    var year2 = document.getElementById("year2").value;
    var grade2 = document.getElementById("grade2").value;
    var job1 = document.getElementById("job1").value;
    var company1 = document.getElementById("company1").value;
    var startDate1 = document.getElementById("startDate1").value;
    var endDate1 = document.getElementById("endDate1").value;
    var responsibilities = document.getElementById("responsibilities").value;
    var tSkills = document.getElementById("tSkills").value;
    var softSkills = document.getElementById("softSkills").value;
    var languages = document.getElementById("languages").value;
    var certicateName = document.getElementById("certicateName").value;
    var organizationName = document.getElementById("organizationName").value;
    var websitePortfolio = document.getElementById("websitePortfolio").value;
    var description = document.getElementById("description").value;
    var referName = document.getElementById("referName").value;
    var designationName = document.getElementById("designationName").value;
    var referEmail = document.getElementById("referEmail").value;
    var referPhone = document.getElementById("referPhone").value;

    var formInfo = {
        fullName: fullName,
        fName: fName,
        doB: doB,
        //
        ///
        nationality: nationality,
        email: email,
        tele: tele,
        address: address,
        summary: summary,
        edu1: edu1,
        ins1: ins1,
        year1: year1,
        grade1: grade1,
        edu2: edu2,
        ins2: ins2,
        year2: year2,
        grade2: grade2,
        job1: job1,
        company1: company1,
        startDate1: startDate1,
        endDate1: endDate1,
        responsibilities: responsibilities,
        tSkills: tSkills,
        softSkills: softSkills,
        languages: languages,
        certicateName: certicateName,
        organizationName: organizationName,
        websitePortfolio: websitePortfolio,
        description: description,
        referName: referName,
        designationName: designationName,
        referEmail: referEmail,
        referPhone: referPhone,
    }
    if (fullName === "" || fName === "" || doB === "" || nationality === "" || email === "" || tele === "" || address === "" || summary === "" || edu1 === "" || ins1 === "" || year1 === "" || grade1 === "" || edu2 === "" || ins2 === "" || year2 === "" || grade2 === "" || job1 === "" || company1 === "" || startDate1 === "" || endDate1 === "" || responsibilities === "" || tSkills === "" || softSkills === "" || languages === "" || certicateName === "" || websitePortfolio === "" || description === "" || referName === "" || designationName === "" || referEmail === "" || referPhone === "") {
        Swal.fire({
            text: "Please fill all required fields!",
            icon: "error",
            confirmButtonColor: "rgb(110, 70, 151)",
        });
        // alert("fill all these fields!")
    } else {
        var jForm = JSON.stringify(formInfo);
        localStorage.setItem("resumeData", jForm);
        var selectedTemplate = localStorage.getItem("selectedTemplate")
        // alert("In a few seconds your resume is ready!")
        Swal.fire({
            text: "Your data has been saved! Your resume is ready in just some clicks",
            icon: "success",
            confirmButtonColor: "rgb(110, 70, 151)"
        }).then(() => {
            if (selectedTemplate === "template1") {
                window.location.href = "template1.html";
            } else if (selectedTemplate === "template2") {
                window.location.href = "template2.html"
            } else if (selectedTemplate === "template3") {
                window.location.href = "template3.html"
            }
        })
    }
}
function template1() {
    localStorage.setItem("selectedTemplate", "template1");
    console.log("template 1 clicked");
    window.location.href = "form.html"
}

function template2() {
    localStorage.setItem("selectedTemplate", "template2");
    console.log("template 2 clicked");
    window.location.href = "form.html"
}

function template3() {
    localStorage.setItem("selectedTemplate", "template3")
    console.log("template 3 clicked");
    window.location.href = "form.html"
}

var imageInput = document.getElementById("imgInput");
var previewImg = document.getElementById("previewImg");

window.onload = function () {
    var savedImg = localStorage.getItem("imgData");
    if (savedImg) {
        previewImg.src = savedImg;
        previewImg.style.display = "block";
    }
};

imageInput.addEventListener("change", function () {
    var file = imageInput.files[0];
    if (file) {
        var reader = new FileReader();
        console.log(reader);
        reader.onload = function (e) {
            previewImg.src = e.target.result;
            previewImg.style.display = "block";
            localStorage.setItem("imgData", e.target.result);
        };
    }
    reader.readAsDataURL(file);
});

// function loadTemplate1() {
//     var savedData = localStorage.getItem("resumeData");
//     console.log(savedData);

//     if (!savedData) {
//         Swal.fire({
//             text: "No Data Found!",
//             icon: "error",
//             confirmButtonColor: "rgb(110, 70, 151)",
//         }).then(() => {
//             window.location.href = "form.html";
//         });
//         return;
//     }

//     var dataSaved = JSON.parse(savedData);

//     document.getElementById("name").innerHTML = `${dataSaved.fullName} ${dataSaved.fName}`;
//     document.getElementById("title").innerHTML = `<i class="fas fa-briefcase"></i> ${dataSaved.jobTitle || "Professional"}`;
//     document.getElementById("profile").innerHTML = `<i class="fas fa-user"></i> ${dataSaved.summary}`;

//     document.getElementById("expertise").innerHTML = `
//         <li><i class="fas fa-code"></i> ${dataSaved.tSkills}</li>
//         <li><i class="fas fa-users"></i> ${dataSaved.softSkills}</li>
//     `;

//     document.getElementById("contact").innerHTML = `
//         <p><i class="fas fa-envelope"></i> ${dataSaved.email}</p>
//         <p><i class="fas fa-phone-alt"></i> ${dataSaved.tele}</p>
//         <p><i class="fas fa-map-marker-alt"></i> ${dataSaved.address}</p>
//     `;

//     document.getElementById("references").innerHTML = `
//         <p><i class="fas fa-user-tie"></i> <strong>${dataSaved.referName}</strong></p>
//         <p><i class="fas fa-badge"></i> ${dataSaved.designationName}</p>
//         <p><i class="fas fa-envelope"></i> ${dataSaved.referEmail}</p>
//         <p><i class="fas fa-phone"></i> ${dataSaved.referPhone}</p>
//     `;

//     document.getElementById("experience").innerHTML = `
//         <div>
//             <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
//             <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
//             <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
//             <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
//         </div>
//     `;

//     document.getElementById("education").innerHTML = `
//         <div>
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
//         </div>
//         <div style="margin-top: 15px;">
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
//         </div>
//     `;
// }

function loadTemplate1() {
    var savedData = localStorage.getItem("resumeData");
    console.log(savedData);

    if (!savedData) {
        Swal.fire({
            text: "No Data Found!",
            icon: "error",
            confirmButtonColor: "rgb(110, 70, 151)",
        }).then(function () {
            window.location.href = "form.html";
        });
        return;
    }

    var dataSaved = JSON.parse(savedData);

    document.getElementById("name").innerHTML = dataSaved.fullName + " " + dataSaved.fName;
    document.getElementById("title").innerHTML = '<i class="fas fa-briefcase"></i> ' + (dataSaved.jobTitle || "Professional");
    document.getElementById("profile").innerHTML = '<i class="fas fa-user"></i> ' + dataSaved.summary;

    document.getElementById("expertise").innerHTML = `
        <li><i class="fas fa-code"></i> ${dataSaved.tSkills}</li>
        <li><i class="fas fa-users"></i> ${dataSaved.softSkills}</li>
    `;

    document.getElementById("contact").innerHTML = `
        <p><i class="fas fa-envelope"></i> ${dataSaved.email}</p>
        <p><i class="fas fa-phone-alt"></i> ${dataSaved.tele}</p>
        <p><i class="fas fa-map-marker-alt"></i> ${dataSaved.address}</p>
    `;

    document.getElementById("references").innerHTML = `
        <p><i class="fas fa-user-tie"></i> <strong>${dataSaved.referName}</strong></p>
        <p><i class="fas fa-badge"></i> ${dataSaved.designationName}</p>
        <p><i class="fas fa-envelope"></i> ${dataSaved.referEmail}</p>
        <p><i class="fas fa-phone"></i> ${dataSaved.referPhone}</p>
    `;

    document.getElementById("experience").innerHTML = `
        <div>
            <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
            <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
            <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
            <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
        </div>
    `;

    document.getElementById("education").innerHTML = `
        <div>
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
        </div>
        <div style="margin-top: 15px;">
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
        </div>
    `;

    var savedImg = localStorage.getItem("imgData");
    var profileImg = document.getElementById("profileImage");
    if (savedImg && profileImg) {
        profileImg.src = savedImg;
        profileImg.style.display = "block";
    } else if (profileImg) {
        profileImg.style.display = "none";
    }
}


// function loadTemplate2() {
//     var savedData = localStorage.getItem("resumeData");
//     console.log(savedData);

//     if (!savedData) {
//         Swal.fire({
//             text: "No Data Found!",
//             icon: "error",
//             confirmButtonColor: "rgb(110, 70, 151)",
//         }).then(() => {
//             window.location.href = "form.html";
//         });
//         return;
//     }

//     var dataSaved = JSON.parse(savedData);

//     document.getElementById("name1").innerHTML = `${dataSaved.fullName} ${dataSaved.fName}`;
//     document.getElementById("title1").innerHTML = `<i class="fas fa-briefcase"></i> ${dataSaved.jobTitle || "Professional"}`;
//     document.getElementById("about").innerHTML = `<i class="fas fa-user"></i> ${dataSaved.summary}`;

//     document.getElementById("skills").innerHTML = `
//         <i class="fas fa-code"></i> ${dataSaved.tSkills}
//         <i class="fas fa-users"></i> ${dataSaved.softSkills}
//     `;

//     document.getElementById("contact1").innerHTML = `
//         <i class="fas fa-envelope"></i> ${dataSaved.email}
//         <i class="fas fa-phone-alt"></i> ${dataSaved.tele}
//         <i class="fas fa-map-marker-alt"></i> ${dataSaved.address}
//     `;

//     // document.getElementById("references").innerHTML = `
//     //     <p><i class="fas fa-user-tie"></i> <strong>${dataSaved.referName}</strong></p>
//     //     <p><i class="fas fa-badge"></i> ${dataSaved.designationName}</p>
//     //     <p><i class="fas fa-envelope"></i> ${dataSaved.referEmail}</p>
//     //     <p><i class="fas fa-phone"></i> ${dataSaved.referPhone}</p>
//     // `;

//     document.getElementById("experience1").innerHTML = `
//         <div>
//             <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
//             <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
//             <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
//             <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
//         </div>
//     `;

//     document.getElementById("education1").innerHTML = `
//         <div>
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
//         </div>
//         <div style="margin-top: 15px;">
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
//         </div>
//     `;
// }

function loadTemplate2() {
    var savedData = localStorage.getItem("resumeData");
    console.log(savedData);

    if (!savedData) {
        Swal.fire({
            text: "No Data Found!",
            icon: "error",
            confirmButtonColor: "rgb(110, 70, 151)",
        }).then(function () {
            window.location.href = "form.html";
        });
        return;
    }

    var dataSaved = JSON.parse(savedData);

    document.getElementById("name1").innerHTML = dataSaved.fullName + " " + dataSaved.fName;
    document.getElementById("title1").innerHTML = '<i class="fas fa-briefcase"></i> ' + (dataSaved.jobTitle || "Professional");
    document.getElementById("about").innerHTML = '<i class="fas fa-user"></i> ' + dataSaved.summary;

    document.getElementById("skills").innerHTML = `
        <div>
            <i class="fas fa-code"></i> <strong>Technical Skills:</strong><br>
            ${dataSaved.tSkills}
        </div>
        <div>
            <i class="fas fa-users"></i> <strong>Soft Skills:</strong><br>
            ${dataSaved.softSkills}
        </div>
    `;

    document.getElementById("contact1").innerHTML = `
        <span><i class="fas fa-envelope"></i> ${dataSaved.email}</span>
        <span><i class="fas fa-phone-alt"></i> ${dataSaved.tele}</span>
        <span><i class="fas fa-map-marker-alt"></i> ${dataSaved.address}</span>
    `;

    document.getElementById("experience1").innerHTML = `
        <div>
            <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
            <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
            <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
            <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
        </div>
    `;

    document.getElementById("education1").innerHTML = `
        <div>
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
        </div>
        <div style="margin-top: 15px;">
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
        </div>
    `;

    var savedImg = localStorage.getItem("imgData");
    var profileImg = document.getElementById("profileImage");
    if (savedImg && profileImg) {
        profileImg.src = savedImg;
        profileImg.style.display = "block";
    } else if (profileImg) {
        profileImg.style.display = "none";
    }
}

// function loadTemplate3() {
//     var savedData = localStorage.getItem("resumeData");
//     console.log(savedData);

//     if (!savedData) {
//         Swal.fire({
//             text: "No Data Found!",
//             icon: "error",
//             confirmButtonColor: "rgb(110, 70, 151)",
//         }).then(() => {
//             window.location.href = "form.html";
//         });
//         return;
//     }

//     var dataSaved = JSON.parse(savedData);

//     document.getElementById("name2").innerHTML = `${dataSaved.fullName} ${dataSaved.fName}`;
//     document.getElementById("title2").innerHTML = `<i class="fas fa-briefcase"></i> ${dataSaved.jobTitle || "Professional"}`;
//     document.getElementById("profile2").innerHTML = `<i class="fas fa-user"></i> ${dataSaved.summary}`;

//     // document.getElementById("expertise").innerHTML = `
//     //     <li><i class="fas fa-code"></i> ${dataSaved.tSkills}</li>
//     //     <li><i class="fas fa-users"></i> ${dataSaved.softSkills}</li>
//     // `;

//     document.getElementById("language").innerHTML = `
//     <p>${dataSaved.languages}</p>
//     `
//     document.getElementById("contact2").innerHTML = `
//         <p><i class="fas fa-envelope"></i> ${dataSaved.email}</p>
//         <p><i class="fas fa-phone-alt"></i> ${dataSaved.tele}</p>
//         <p><i class="fas fa-map-marker-alt"></i> ${dataSaved.address}</p>
//     `;

//     // document.getElementById("references2").innerHTML = `
//     //     <p><i class="fas fa-user-tie"></i> <strong>${dataSaved.referName}</strong></p>
//     //     <p><i class="fas fa-badge"></i> ${dataSaved.designationName}</p>
//     //     <p><i class="fas fa-envelope"></i> ${dataSaved.referEmail}</p>
//     //     <p><i class="fas fa-phone"></i> ${dataSaved.referPhone}</p>
//     // `;

//     document.getElementById("experience2").innerHTML = `
//         <div>
//             <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
//             <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
//             <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
//             <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
//         </div>
//     `;

//     document.getElementById("education2").innerHTML = `
//         <div>
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
//         </div>
//         <div style="margin-top: 15px;">
//             <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
//             <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
//             <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
//         </div>
//     `;

//     document.getElementById("volunteer").innerHTML = `<p>Not specified</p>`;

// }
function loadTemplate3() {
    var savedData = localStorage.getItem("resumeData");
    console.log(savedData);

    if (!savedData) {
        Swal.fire({
            text: "No Data Found!",
            icon: "error",
            confirmButtonColor: "rgb(110, 70, 151)",
        }).then(function () {
            window.location.href = "form.html";
        });
        return;
    }

    var dataSaved = JSON.parse(savedData);

    document.getElementById("name2").innerHTML = dataSaved.fullName + " " + dataSaved.fName;
    document.getElementById("title2").innerHTML = '<i class="fas fa-briefcase"></i> ' + (dataSaved.jobTitle || "Professional");
    document.getElementById("profile2").innerHTML = '<i class="fas fa-user"></i> ' + dataSaved.summary;

    document.getElementById("language").innerHTML = '<p><i class="fas fa-language"></i> ' + dataSaved.languages + '</p>';

    document.getElementById("contact2").innerHTML = `
        <div class="contact-item"><i class="fas fa-envelope"></i> ${dataSaved.email}</div>
        <div class="contact-item"><i class="fas fa-phone-alt"></i> ${dataSaved.tele}</div>
        <div class="contact-item"><i class="fas fa-map-marker-alt"></i> ${dataSaved.address}</div>
    `;

    document.getElementById("experience2").innerHTML = `
        <div>
            <p><i class="fas fa-briefcase"></i> <strong>${dataSaved.job1}</strong></p>
            <p><i class="fas fa-building"></i> ${dataSaved.company1}</p>
            <p><i class="fas fa-calendar-alt"></i> ${dataSaved.startDate1} - ${dataSaved.endDate1}</p>
            <p><i class="fas fa-tasks"></i> ${dataSaved.responsibilities}</p>
        </div>
    `;

    document.getElementById("education2").innerHTML = `
        <div>
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu1}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins1}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year1} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade1}</p>
        </div>
        <div style="margin-top: 15px;">
            <p><i class="fas fa-graduation-cap"></i> <strong>${dataSaved.edu2}</strong></p>
            <p><i class="fas fa-university"></i> ${dataSaved.ins2}</p>
            <p><i class="fas fa-calendar"></i> Year: ${dataSaved.year2} | <i class="fas fa-star"></i> Grade: ${dataSaved.grade2}</p>
        </div>
    `;

    var techSkills = dataSaved.tSkills || "Not specified";
    var softSkills = dataSaved.softSkills || "Not specified";

    document.getElementById("skills").innerHTML = `
        <p><i class="fas fa-code"></i> <strong>Technical:</strong> ${techSkills}</p>
        <p><i class="fas fa-users"></i> <strong>Soft:</strong> ${softSkills}</p>
    `;

    document.getElementById("volunteer").innerHTML = '<p><i class="fas fa-heart"></i> Not specified</p>';

    var savedImg = localStorage.getItem("imgData");
    var profileImg = document.getElementById("profileImage");
    if (savedImg && profileImg) {
        profileImg.src = savedImg;
        profileImg.style.display = "block";
    } else if (profileImg) {
        profileImg.style.display = "none";
    }
}