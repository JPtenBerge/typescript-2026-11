
function getDingen(): 'hoi' | 'doei' | 'wow' | 'ok' {
    return 'hoi';
}

let ding = getDingen();
switch (ding) {
    case 'hoi': console.log('doei!'); break;
    case 'wow': console.log('wooooooow'); break;
    case 'doei': console.log('doei!'); break;
    case 'ok': console.log('wooooooow'); break;
    default: {
        console.log('' + (ding satisfies never))
    };
}
