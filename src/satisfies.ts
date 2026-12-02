

interface Color {
    [prop: string]: string | number;
}


let colors = {
    green: '#0075c3',
    red: 240,
    // blue: true
} satisfies Color;
colors.green.slice(4);
console.log(colors.red * 10);
