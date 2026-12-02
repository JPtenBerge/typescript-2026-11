declare let process: {
    exit(exitcode: number): never;
};

process.exit(14);
console.log('qwer');
