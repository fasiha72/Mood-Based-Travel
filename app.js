 const destinations = {
      romantic: {
        name: "Maldives",
        image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd",
        desc: "Crystal clear water and peaceful beaches — perfect for a romantic getaway."
      },
      adventure: {
        name: "Hunza Valley",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        desc: "Beautiful mountains and thrilling adventures await in Hunza."
      },
      relax: {
        name: "Bali",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        desc: "Relax with serene beaches, tropical vibes, and luxurious resorts."
      },
      nature: {
        name: "Switzerland",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        desc: "Enjoy breathtaking landscapes, green valleys, and snowy mountains."
      }
    };

    function showDestination(mood) {
      const result = document.getElementById('result');
      document.getElementById('destinationName').innerText = destinations[mood].name;
      document.getElementById('destinationImage').src = destinations[mood].image;
      document.getElementById('destinationDesc').innerText = destinations[mood].desc;
      result.style.display = 'block';
    }