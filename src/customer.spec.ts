


describe('huh', () => {
    it('transforms stuff', () => { // unit test

        let targetObj = { doe() { return 14; } };

        vi.spyOn(targetObj, 'doe').mockReturnValue(14)

        

    })
})

