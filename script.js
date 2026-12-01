// Interactive photo switcher between the two student photos

const photos = [
  {
    src: "idphoto.jpg",
    alt: "Portrait photo of AKANDWANAHO SIMON KATOZI (ID Photo)",
    label: "Photo 1 of 2"
  },
  {
    src: "smn.jpg",
    alt: "Second photo of AKANDWANAHO SIMON KATOZI",
    label: "Photo 2 of 2"
  }
];

let currentPhotoIndex = 0;

const studentPhotoEl = document.getElementById("studentPhoto");
const photoFrameEl = document.getElementById("photoFrame");
const photoBadgeEl = document.getElementById("photoBadge");
const nextImageBtn = document.getElementById("nextImageBtn");
const prevImageBtn = document.getElementById("prevImageBtn");

function updatePhoto(index) {
  currentPhotoIndex = (index + photos.length) % photos.length;
  const activePhoto = photos[currentPhotoIndex];

  studentPhotoEl.src = activePhoto.src;
  studentPhotoEl.alt = activePhoto.alt;
  photoBadgeEl.textContent = `${activePhoto.label} \u2022 Click image to switch`;
}

function showNextPhoto() {
  updatePhoto(currentPhotoIndex + 1);
}

function showPreviousPhoto() {
  updatePhoto(currentPhotoIndex - 1);
}

// Switch image when clicking the photo itself
photoFrameEl.addEventListener("click", showNextPhoto);

// Allow keyboard activation (Enter or Space) on the photo frame
photoFrameEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showNextPhoto();
  }
});

// Switch image when clicking Next Image or Previous Image buttons
nextImageBtn.addEventListener("click", showNextPhoto);
prevImageBtn.addEventListener("click", showPreviousPhoto);
