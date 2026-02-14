        let btn = document.getElementById('btn')

        btn.addEventListener('click', function () {
            let input = document.getElementById('input')
            let character = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_-+={}[]|\\:;'<,>.?/~"
            let passwordLength = 14
            let password = ''
            for (let i = 0; i < passwordLength; i++) {
                const randomNumber = Math.floor(Math.random() * character.length)
                password += character.substring(randomNumber, randomNumber + 1)
            }
            input.value = password

        })

            let copy = document.getElementById('clipBoard')
            copy.addEventListener('click', function () {
                let input = document.getElementById('input')
                let msg = document.getElementById('msg')

                navigator.clipboard.writeText(input.value);
                msg.textContent = 'copied'
                   setTimeout(function () {
                msg.textContent = ""
            }, 2000)

            })