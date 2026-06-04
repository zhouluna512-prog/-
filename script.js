const slides = [
  {
    image: "assets/page-01.pdf.png",
    text: "黑屏。靜默。然後，一聲清脆的斷裂聲。"
  },
  {
    image: "assets/page-02.pdf.png",
    text: "慢嚼把觀眾帶到不該靠近的位置。"
  },
  {
    image: "assets/page-03.pdf.png",
    text: "咳嗽讓身體第一次失去控制。"
  },
  {
    image: "assets/page-04.pdf.png",
    text: "鏡前的血把日常空間變成恐怖現場。"
  },
  {
    image: "assets/page-05.pdf.png",
    text: "黑色纖維被拉出，未知終於有了形狀。"
  },
  {
    image: "assets/page-06.pdf.png",
    text: "它離開身體後仍然跳動。"
  },
  {
    image: "assets/page-07.pdf.png",
    text: "毛孔成為出口，皮膚不再可靠。"
  },
  {
    image: "assets/page-08.pdf.png",
    text: "凝視交換，鏡頭開始反看。"
  },
  {
    image: "assets/page-09.pdf.png",
    text: "最後，鏡頭轉向正在觀看的人。"
  }
];

const buttons = document.querySelectorAll(".beat");
const previewImage = document.querySelector("#preview-image");
const previewStep = document.querySelector("#preview-step");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.slide);
    const slide = slides[index];

    previewImage.src = slide.image;
    previewStep.textContent = slide.text;

    buttons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});
