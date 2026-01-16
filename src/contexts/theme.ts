import IconSun from "/images/icon-sun.svg";
import MoonIcon from "/images/icon-moon.svg";

export const themeConfig = {
    light: {
        name: "light",
        layout: {
            heroClass:"theme-light",
            backgroundColor: "bg-little-dark-white",
            textColor: "text-neutral-gray",
        },

        todo: {
            backgroundColor: "bg-light-white",
            borderColor: "border-light-gray",
            textColor: "text-light-navy",
        },

        icon: MoonIcon
    },

    dark: {
        name: "dark",
        layout: {
            heroClass:"theme-dark",
            backgroundColor: "bg-dark-navy",
            textColor: "text-dark-medium-gray",
        },

        todo: {
            backgroundColor: "bg-dark-grayish-navy",
            borderColor: "border-darkness-gray",
            textColor: "text-little-dark-white",
        },

        icon: IconSun
    }

}
