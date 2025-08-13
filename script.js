const input = document.getElementById("number");
const output = document.getElementById("output");
const convertBtn = document.getElementById("convert-btn");

convertBtn.addEventListener("click", () => {
    if (input.value === "") {
        output.textContent = "Please enter a valid number";
        return;
    }else if (input.value <0) {
        output.textContent = "Please enter a number greater than or equal to 1";
        return;
    }else if (input.value >= 4000) {
        output.textContent = "Please enter a number less than or equal to 3999";
        return;
    }
    const result = convertToRoman(input.value);
    output.innerText = result;
})

function convertToRoman(num) {
    const val = [
        1000, 900, 500, 400,100, 90, 50, 40,10, 9, 5, 4,1
    ];
    const syms = [
        "M", "CM", "D", "CD","C", "XC", "L", "XL","X", "IX", "V", "IV","I"
    ];
    let romanNumeral = "";
    let i = 0;
    while (num > 0) {
        const div = Math.floor(num / val[i]);
        num -= div * val[i];
        romanNumeral += syms[i].repeat(div);
        i++
    }
    return romanNumeral;
}