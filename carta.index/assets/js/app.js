// Espera o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', (event) => {
    const btn = document.querySelector(".no");
    let position = 0;
    let isAnimating = false;

    btn.addEventListener("click", function() {
        if (!isAnimating) {
            isAnimating = true;
            position = position === 0 ? 150 : 0;
            btn.style.transform = `translate(0px, ${position}px)`;
            btn.style.transition = "all 0.2s ease";

            setTimeout(function() {
                isAnimating = false;
            }, 200);

            // Adiciona o alerta de confirmação ao clicar no botão "Não"
            Swal.fire({
                title: 'Ei, o que você está fazendo?',
                text: 'Tentando apertar no "Não", em? Não pode!',
                icon: 'warning',
                confirmButtonText: 'Desculpa! 😅'
            });
        }
    });

    btn.addEventListener("mouseover", function() {
        if (!isAnimating) {
            isAnimating = true;
            position = position === 0 ? 150 : 0;
            btn.style.transform = `translate(0px, ${position}px)`;
            btn.style.transition = "all 0.2s ease";

            setTimeout(function() {
                isAnimating = false;
            }, 200);
        }
    });

    const sim = document.getElementById('yes');

    sim.addEventListener("click", () => {
        let currentIndex = 0;
        const cartas = [
            'Carta 1: Ah, meu amor, é tão difícil colocar em palavras tudo o que sinto por você. Esta carta é apenas uma pequena tentativa de expressar o quanto você significa para mim, cheia de amor e um pouco de dificuldade para encontrar as palavras certas. Cada sorriso seu ilumina meu dia de uma forma única. O cantor Roberto Carlos já expressou algo que por você eu sinto com tanta intensidade: "Eu quero olhar nos seus olhos sem duvidar do que faço, quero beijar sua boca e te prender nos meus braços." Isso já acontece, e mesmo que não seja todos os dias que eu possa olhar os seus olhos, estou ansioso pra que isso seja uma constante, meu amor.💖',
            'Carta 2: Bom, meu amor, quero agradecer, nesta segunda carta, por todos os sorrisos, os momentos especiais e o carinho que você me dá. Que venham muitos mais, sempre ao seu lado. Você me encanta de tantas formas… Estar com você é como viver dentro de uma história bonita daquelas que a gente quer reler mil vezes, só pra sentir tudo de novo. Seu abraço é meu refúgio quando as coisas apertam — ele me acalma, me segura e me fortalece. E seus olhos… ah, eles brilham de um jeito apaixonante quando você fala dos seus livros e autores favoritos. Eu te observo nesses momentos e me sinto sortudo por estar ao seu lado, compartilhando o que te faz vibrar. Adoro sua boca — não só pelos beijos, mas pelos sorrisos sinceros e pelas palavras que aquecem meu coração. Seu cabelo, suas formas, sua presença… tudo em você é admirável. Mas é mais do que aparência: é o conjunto de gestos, o cuidado, a energia única que só você tem.',
            'Carta 3: Chegamos à terceira carta. E mesmo que eu passasse dias, noites, meses ou anos tentando expressar tudo o que sinto por você, ainda assim nenhuma palavra, verso ou canção seria suficiente. É como se o amor que cresce dentro de mim por você fosse maior do que qualquer linguagem. Quero que você saiba que eu te amo de um jeito tão intenso, tão verdadeiro, que todos os dias acordo com um único pensamento: como posso te conquistar de novo hoje? Porque te amar não é algo que simplesmente acontece — é algo que eu escolho fazer todos os dias, com o coração cheio e os olhos brilhando por saber que é você. Você me inspira, me move, me dá sentido. E eu nunca vou parar de tentar te surpreender, de te fazer sorrir, de cuidar de você e de mostrar, nos gestos e nas palavras, o quanto você é especial pra mim. Essa carta é só mais uma pequena forma de te lembrar disso: eu te amo. Muito. Profundamente. E quero continuar te ganhando, dia após dia, como se fosse sempre a primeira vez. ❤️'
        ];

        function mostrarCarta(index) {
            Swal.fire({
                title: `Carta ${index + 1}`,
                text: cartas[index],
                showCancelButton: index > 0,
                confirmButtonText: 'Avançar',
                cancelButtonText: 'Voltar',
                reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    // Avançar
                    if (currentIndex < cartas.length - 1) {
                        currentIndex++;
                        mostrarCarta(currentIndex);
                    } else {
                        // Exibir a imagem após a última carta
                        Swal.fire({
                            title: 'Você me trazendo um sorriso sincero. Te amooo❤️.',
                            imageUrl: 'assets/img/casal.jpg',
                            imageAlt: 'Imagem de Teste',
                            confirmButtonText: 'Fechar',
                            customClass: {
                                image: 'custom-swal-image'  
                            }
                        }).then(() => {
                            // Apresenta o vídeo após fechar a imagem
                            let videoIndex = 0; 
                            const videos = [
                                'assets/video/eu a patroaa.mp4', 
                                'assets/video/friends.mp4' 
                            ];

                            function mostrarVideo(index) {
                                const audio = document.getElementById('bg-music');
                                audio.pause(); // Pausa a música
                            
                                Swal.fire({
                                    title: `Cenas especiais que me fazem lembrar de você e que, com certeza, eu acho que irão te fazer sorrir. 🥰`,
                                    html: `<video width="300" height="300" controls autoplay>
                                              <source src="${videos[index]}" type="video/mp4">
                                              Seu navegador não suporta o elemento de vídeo.
                                           </video>`,
                                    showCancelButton: true,
                                    confirmButtonText: 'Avançar',
                                    cancelButtonText: 'Voltar',
                                    reverseButtons: true,
                                    customClass: {
                                        popup: 'custom-swal-popup',
                                        overlay: 'custom-swal-overlay' 
                                    }
                                
                                
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        // Avançar
                                        if (index < videos.length - 1) {
                                            index++;
                                            mostrarVideo(index);
                                        } else {
                                            // Mensagem final após o último vídeo
                                            Swal.fire({
                                                title: 'É isso!',
                                                text: 'Espero que tenha gostado das cartas. Com amor, de Adriano para minha Doce Jana.❤️🥰',
                                                icon: 'success',
                                                confirmButtonText: 'OK'
                                            }).then(() => {
                                                audio.play(); // Reinicia a música após o último vídeo
                                            });
                                        }
                                    } else if (result.dismiss === Swal.DismissReason.cancel) {
                                        // Voltar
                                        if (index > 0) {
                                            index--;
                                            mostrarVideo(index);
                                        } else {
                                            audio.play(); // Reinicia a música se voltar ao início
                                        }
                                    }
                                });
                            }
                            
                            // Inicia a exibição do primeiro vídeo
                            mostrarVideo(videoIndex); // Inicia a exibição do primeiro vídeo
                            
                        });
                    }
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    if (currentIndex > 0) {
                        currentIndex--;
                        mostrarCarta(currentIndex);
                    }
                }
            });
        }

        mostrarCarta(currentIndex);
    });
});