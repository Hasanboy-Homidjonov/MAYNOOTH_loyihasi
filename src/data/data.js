import sunnyDays from "../assets/imags/sunny.png"
import comfyBedcovers from "../assets/imags/comfy.png"
import statementPieces from "../assets/imags/mirror.png"
import designerSectionals from "../assets/imags/header.png"
import brightDressers from "../assets/imags/bring.png"
import upgradeRugs from "../assets/imags/rugs.png"

const interiorDescription =
  "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua."

const ideas = [
  {
    id: 1,
    title: "Sunny Days",
    img: sunnyDays,
    buttonText: "Shop Now"
  },
  {
    id: 2,
    title: "Comfy Bedcovers",
    img: comfyBedcovers,
    buttonText: "Shop Now"
  },
  {
    id: 3,
    title: "Statement Pieces",
    img: statementPieces,
    buttonText: "Shop Now"
  },
  {
    id: 4,
    title: "Spring Sofas",
    img: designerSectionals,
    buttonText: "Shop Now"
  }
]

export const interiorIdeas = [
  {
    id: 1,
    title: "Home For Designer Sectionals",
    img: designerSectionals,
    description: interiorDescription,
    buttonText: "Take A Look"
  },
  {
    id: 2,
    title: "Bring In Bright Dressers",
    img: brightDressers,
    description: interiorDescription,
    buttonText: "Take A Look"
  },
  {
    id: 3,
    title: "Upgrade Your Rugs",
    img: upgradeRugs,
    description: interiorDescription,
    buttonText: "Take A Look"
  }
]

export default ideas