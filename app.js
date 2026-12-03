document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("ar-EG");

const sections = [

    {
        title: "1. السلامة من الحريق والاستعداد للطوارئ",
        items: [
            "1.1 مؤشرات ضغط طفايات الحريق ضمن النطاق الأخضر",
            "1.2 طفايات الحريق سهلة الوصول وغير محجوبة",
            "1.3 تم فحص طفايات الحريق شهريًا",
            "1.4 جميع مسارات ومخارج وأبواب الطوارئ مفتوحة وخالية من أي عوائق",
            "1.5 إنارة الطوارئ وعلامات مخارج الطوارئ تعمل عند انقطاع التيار",
            "1.6 أزرار تشغيل إنذار الحريق سهلة الوصول",
            "1.7 لوحة إنذار الحريق تعمل بصورة سليمة",
            "1.8 نظام مياه مكافحة الحريق مضبوط على وضع التشغيل التلقائي",
            "1.9 غرفة المضخات بحالة جيدة من حيث النظافة والترتيب"
        ]
    },

    {
        title: "2. الالتزام بمعدات الوقاية الشخصية (PPE)",
        items: [
            "2.1 يتم ارتداء معدات الوقاية الشخصية المناسبة بالطريقة الصحيحة",
            "2.2 معدات الوقاية الشخصية بحالة جيدة وصالحة للاستخدام"
        ]
    },

    {
        title: "3. السلامة الكهربائية والأنظمة الكهربائية",
        items: [
            "3.1 جميع اللوحات الكهربائية يسهل الوصول إليها وغير محجوبة",
            "3.2 لا توجد أسلاك تالفة أو مهترئة أو مكشوفة",
            "3.3 لا توجد وصلات أو أجزاء ملتصقة بشريط لاصق"
        ]
    },

    {
        title: "4. سلامة الآلات والمعدات",
        items: [
            "4.1 جميع واقيات الآلات موجودة ومثبتة بإحكام وغير تالفة",
            "4.2 لا يقوم بتشغيل الآلات إلا أفراد مدربون ومصرح لهم"
        ]
    },

    {
        title: "5. النظافة والترتيب وبيئة العمل",
        items: [
            "5.1 جميع الممرات ومناطق الحركة والعمل خالية من العوائق",
            "5.2 صناديق المخلفات غير ممتلئة بما يزيد على سعتها",
            "5.3 الإضاءة كافية لتنفيذ الأعمال المطلوبة"
        ]
    },

    {
        title: "6. المواد الخطرة والسلامة الكيميائية",
        items: [
            "6.1 نشرات SDS متاحة وسهلة الوصول",
            "6.2 جميع العبوات تحمل ملصقات واضحة",
            "6.3 قفازات مقاومة للمواد الكيميائية متاحة",
            "6.4 المواد الكيميائية ضمن تاريخ الصلاحية"
        ]
    },

    {
        title: "7. منطقة مولد الديزل",
        items: [
            "7.1 لا توجد تسربات وقود أو زيوت",
            "7.2 الكابلات والتوصيلات الكهربائية سليمة",
            "7.3 فاصل الزيت سليم ومحكم التثبيت"
        ]
    },

    {
        title: "8. غرفة اختبار الضغط العالي",
        items: [
            "8.1 غطاء غرفة الاختبار مغلق ومؤمن بإحكام",
            "8.2 منطقة العزل خالية من الأشخاص"
        ]
    },

    {
        title: "9. منطقة اللحام",
        items: [
            "9.1 المواد القابلة للاشتعال تبعد 11 مترًا على الأقل",
            "9.2 كابلات اللحام والتوصيلات بحالة جيدة",
            "9.3 ستائر اللحام بحالة جيدة",
            "9.4 طفايات الحريق متوفرة",
            "9.5 العاملون يرتدون معدات الوقاية الخاصة باللحام"
        ]
    },

    {
        title: "10. منطقة تخزين أنابيب الغاز المضغوط",
        items: [
            "10.1 الأسطوانات مخزنة رأسيًا ومحمية من السقوط",
            "10.2 الأسطوانات بعيدة عن مصادر الحرارة",
            "10.3 الأكسجين والغازات القابلة للاشتعال مخزنة بشكل منفصل",
            "10.4 الصمامات مغلقة بإحكام",
            "10.5 التهوية جيدة في منطقة التخزين"
        ]
    }

];

let oneDriveFolderHandle = null;

const container =
    document.getElementById("checklist-container");

let html = "";

sections.forEach((section, sIndex) => {

    html += `
<div class="section">

<div class="section-title">
${section.title}
</div>
`;

    section.items.forEach((item, iIndex) => {

        const itemId = `item_${sIndex}_${iIndex}`;

        html += `
<div class="item">

<div class="item-text">
${item}
</div>

<div class="status-group">

<label>
<input
type="radio"
name="${itemId}"
value="ok"
onchange="
setStatus(this,'ok');
saveData();
">
مطابق
</label>

<label>
<input
type="radio"
name="${itemId}"
value="nok"
onchange="
setStatus(this,'nok');
saveData();
">
غير مطابق
</label>

<label>
<input
type="radio"
name="${itemId}"
value="follow"
onchange="
setStatus(this,'follow');
saveData();
">
يحتاج متابعة
</label>

</div>

<div class="notes-image-container">

<textarea
class="inspection-notes"
data-item="${itemId}"
placeholder="أدخل الملاحظات">
</textarea>

<label class="upload-btn upload-btn-camera"
title="التقاط صورة">

📷

<input
type="file"
accept="image/*"
capture
onchange="previewImage(event,'img_${itemId}')">

</label>

<label class="upload-btn upload-btn-gallery"
title="اختيار صورة">

🖼

<input
type="file"
accept="image/*"
onchange="previewImage(event,'img_${itemId}')">

</label>

    <img
    id="img_${itemId}"
    class="preview-image">

    <button
    type="button"
    class="delete-image-btn"
    onclick="deleteImage('img_${itemId}')">

    🗑

    </button>

</div>

</div>

</div>
`;
    });

    html += `</div>`;
});

container.innerHTML = html;

function previewImage(event, imageId) {

    alert("previewImage started");

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        const img =
            document.getElementById(imageId);

        img.src = e.target.result;

        img.style.display = "block";

        console.log("saved image =", img.src);

        saveData();
    };

    reader.readAsDataURL(file);
}

async function openCamera(imageId) {

    try {

        alert("camera started");
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "environment"
            }
        });

        alert("camera stream connected");

        const video = document.createElement("video");
        video.setAttribute("controls", true);
        alert("video element created");
        video.autoplay = true;
        video.playsInline = true;
        video.style.position = "fixed";
        video.style.top = "50px";

        video.style.left = "10px";

        video.style.width = "300px";

        video.style.height = "300px";

        video.style.border = "5px solid red";

        video.style.background = "yellow";

        video.style.zIndex = "999999";

        video.style.objectFit = "cover";
        document.body.appendChild(video);

        video.style.display = "block";

        document.body.style.background = "yellow";

        alert(document.body.contains(video));

        video.style.background = "red";

        alert("video added to page");


        video.onloadeddata = () => {
            console.log("video loaded");
        };

        video.srcObject = stream;
        document.body.appendChild(
            document.createTextNode(
                "VIDEO CREATED"
            )
        );
        video.style.background = "red";
        document.body.appendChild(video);

        setTimeout(() => {
            console.log(
                "video size:",
                video.videoWidth,
                video.videoHeight
            );
        }, 3000);
        await new Promise(resolve => {
            video.onloadedmetadata = () => {
                video.play();
                resolve();
            };
        });

        video.addEventListener("click", async () => {

            await new Promise(resolve => setTimeout(resolve, 300));

            const canvas = document.createElement("canvas");

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const ctx = canvas.getContext("2d");

            console.log("capture", video.readyState);

            ctx.drawImage(
                video,
                0,
                0,
                canvas.width,
                canvas.height
            );

            document.body.appendChild(canvas);

            canvas.style.position = "fixed";
            canvas.style.top = "10px";
            canvas.style.right = "10px";
            canvas.style.width = "250px";
            canvas.style.border = "5px solid red";
            canvas.style.zIndex = "999999";

            const imageData =
                canvas.toDataURL("image/jpeg", 0.95);

            console.log(imageData.substring(0, 100));

            const img =
                document.getElementById(imageId);

            img.src = imageData;
            img.style.display = "block";

            stream.getTracks()
                .forEach(track => track.stop());

            video.remove();

            saveData();
        });

    } catch (error) {

        alert("تعذر فتح الكاميرا");

        console.error(error);

    }
}

/* أضف هذا الجزء أسفلها */

function setStatus(radio, status) {

    const item =
        radio.closest(".item");

    item.classList.remove(
        "item-ok",
        "item-nok",
        "item-follow"
    );

    if (status === "ok") {
        item.classList.add("item-ok");
    }

    if (status === "nok") {
        item.classList.add("item-nok");
    }

    if (status === "follow") {
        item.classList.add("item-follow");
    }

    updateStatistics();
}

function deleteImage(imageId) {

    const img =
        document.getElementById(imageId);

    img.src = "";

    img.style.display = "none";
}

function saveData() {

    const inspectionData = {};

    document
        .querySelectorAll(".item")
        .forEach((item, index) => {

            const note =
                item.querySelector("textarea")?.value || "";

            const selected =
                item.querySelector(
                    'input[type="radio"]:checked'
                );

            const image =
                item.querySelector(".preview-image");


            inspectionData[index] = {

                note: note,

                status:
                    selected ? selected.value : "",

                image:
                    image ? image.src : ""
            };
        });

    inspectionData.inspector =
        document.getElementById("inspector").value;

    localStorage.setItem(
        "dailyInspection",
        JSON.stringify(inspectionData)
    );
}

function loadData() {

    const data =
        JSON.parse(
            localStorage.getItem(
                "dailyInspection")
        );

    if (!data) return;

    if (data.inspector) {

        document.getElementById(
            "inspector"
        ).value =
            data.inspector;
    }

    document
        .querySelectorAll(".item")
        .forEach((item, index) => {

            if (!data[index])
                return;

            const textarea =
                item.querySelector("textarea");

            textarea.value =
                data[index].note || "";

            if (
                data[index].image &&
                data[index].image !== ""
            ) {


                const img =
                    item.querySelector(".preview-image");

                img.src = data[index].image;

                img.style.display = "block";



                img.style.visibility = "visible";
                img.style.opacity = "1";

            }
            if (data[index].status) {

                const radio =
                    item.querySelector(
                        `input[value="${data[index].status}"]`
                    );

                if (radio) {

                    radio.checked = true;

                    setStatus(
                        radio,
                        data[index].status
                    );

                }

            }

        });
}

setTimeout(() => {

    document
        .querySelectorAll("textarea")
        .forEach(control => {

            control.addEventListener(
                "input",
                saveData);

        });

    document
        .getElementById("inspector")
        .addEventListener(
            "input",
            saveData);

    loadData();

    updateStatistics();

}, 100);

function updateStatistics() {

    const total =
        document.querySelectorAll(".item").length;

    const ok =
        document.querySelectorAll(
            'input[value="ok"]:checked'
        ).length;

    const follow =
        document.querySelectorAll(
            'input[value="follow"]:checked'
        ).length;

    const nok =
        document.querySelectorAll(
            'input[value="nok"]:checked'
        ).length;

    const inspected =
        ok + follow + nok;

    const remaining =
        total - inspected;

    const completion =
        Math.round(
            (inspected / total) * 100
        );

    document.getElementById(
        "totalCount"
    ).textContent = total;

    document.getElementById(
        "okCount"
    ).textContent = ok;

    document.getElementById(
        "followCount"
    ).textContent = follow;

    document.getElementById(
        "nokCount"
    ).textContent = nok;

    document.getElementById(
        "inspectedCount"
    ).textContent = inspected;

    document.getElementById(
        "remainingCount"
    ).textContent = remaining;

    document.getElementById(
        "completionCount"
    ).textContent = completion + "%";

}

async function generatePDF() {

    const target =
        document.querySelector(".container");

    await new Promise(
        resolve =>
            setTimeout(resolve, 500)
    );


    const canvas =
        await html2canvas(
            target,
            {
                scale: 2,
                useCORS: true
            }
        );

    const imgData =
        canvas.toDataURL(
            "image/png"
        );

    const { jsPDF } =
        window.jspdf;

    const pdf =
        new jsPDF(
            'p',
            'mm',
            'a4'
        );

    const imgWidth = 210;

    const pageHeight = 297;

    const imgHeight =
        (canvas.height * imgWidth)
        / canvas.width;

    let heightLeft =
        imgHeight;

    let position = 0;

    pdf.addImage(
        imgData,
        'PNG',
        0,
        position,
        imgWidth,
        imgHeight
    );

    heightLeft -= pageHeight;

    while (heightLeft > 0) {

        position =
            heightLeft - imgHeight;

        pdf.addPage();

        pdf.addImage(
            imgData,
            'PNG',
            0,
            position,
            imgWidth,
            imgHeight
        );

        heightLeft -= pageHeight;

    }

    pdf.save(
        "Inspection_Report.pdf"
    );

}

async function connectOneDrive() {

    try {

        oneDriveFolderHandle =
            await window.showDirectoryPicker();
        await saveFolderHandle();

        alert(
            "تم ربط مجلد OneDrive بنجاح"
        );


    }

    catch (error) {

        alert(
            "تم إلغاء اختيار المجلد"
        );

    }

}


async function saveFolderHandle() {

    try {

        localStorage.setItem(
            "OneDriveConnected",
            "true"
        );

    }
    catch (error) {

        console.error(error);

    }

}


async function saveToOneDrive() {

    try {

        alert(
            oneDriveFolderHandle.name
        );


        const dataFolder =
            await oneDriveFolderHandle.getDirectoryHandle(
                "Data"
            );
        
        alert("1");

        const fileHandle =
            await dataFolder.getFileHandle(
                "InspectionData.json",
                {
                    create: true
                }
            );

        alert("2");

        const writable =
            await fileHandle.createWritable();

        alert("3");

        await writable.close();

        alert("4");
        
        alert("Data folder found");

      
        const jsonData = {

            inspector:

                document.getElementById(
                    "inspector"
                ).value,

            date:

                document.getElementById(
                    "currentDate"
                ).textContent,

            ok:

                document.querySelectorAll(
                    'input[value="ok"]:checked'
                ).length,

            nok:

                document.querySelectorAll(
                    'input[value="nok"]:checked'
                ).length,

            follow:

                document.querySelectorAll(

                    'input[value="follow"]:checked'

                ).length,
            items: Array.from(

                document.querySelectorAll(
                    ".item"
                )

            ).map(item => {

                const text =

                    item.querySelector(
                        ".item-text"
                    )?.textContent.trim();

                const selected =

                    item.querySelector(
                        'input[type="radio"]:checked'
                    );

                const notes =

                    item.querySelector(
                        ".inspection-notes"
                    )?.value || "";

                const image =

                    item.querySelector(
                        ".preview-image"
                    );

                return {

                    text: text,

                    status: selected
                        ? selected.value
                        : null,

                    notes: notes,

                    hasImage:

                        Boolean(

                            image?.src &&

                            image.src.startsWith(
                                "data:image"
                            )

                        )


                };

            })
        };


        await writable.write(
            JSON.stringify(
                jsonData,
                null,
                2
            )
        );

        await writable.close();

        alert(
            "تم إنشاء InspectionData.json بنجاح"
        );

    }

    catch (error) {

        alert(
            error.message
        );

    }

}

function clearAllData() {

    if (
        !confirm(
            "هل تريد حذف جميع بيانات التفتيش؟"
        )
    ) {
        return;
    }

    localStorage.removeItem(
        "dailyInspection"
    );

    location.reload();
}



const oneDriveBtn =

    document.getElementById(
        "oneDriveBtn"
    );

if (oneDriveBtn) {

    oneDriveBtn.addEventListener(
        "click",
        connectOneDrive
    );

}

if (
    localStorage.getItem(
        "OneDriveConnected"
    ) === "true"
) {

    const btn =
        document.getElementById(
            "oneDriveBtn"
        );

    if (btn) {
        btn.innerHTML =
            "✅ OneDrive متصل";
    }

}

async function loadFromOneDrive() {

    try {

        const dataFolder =
            await oneDriveFolderHandle.getDirectoryHandle(
                "Data"
            );

        const fileHandle =
            await dataFolder.getFileHandle(
                "InspectionData.json"
            );

        const file =
            await fileHandle.getFile();

        const text =
            await file.text();

        const data =
            JSON.parse(text);

        alert(
            "تم تحميل البيانات بنجاح"
        );


        alert(
            data.inspector
        );


        if (data.inspector) {

            document.getElementById(
                "inspector"
            ).value =
                data.inspector;

        }


        console.log(data);

        document
            .querySelectorAll(".item")
            .forEach((item, index) => {

                if (!data.items?.[index])
                    return;

                const textarea =
                    item.querySelector(
                        ".inspection-notes"
                    );


                console.log(
                    "Found textarea",
                    index,
                    textarea
                );

                if (textarea) {

                    textarea.value =
                        data.items[index].notes || "";

                }

            });

    }
    catch (error) {

        alert(
            error.message
        );

    }

}


function toggleActionsMenu() {

    document
        .getElementById("actionsMenu")
        .classList.toggle("show");

}

