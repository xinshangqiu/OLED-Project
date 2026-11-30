/* Generated from frozen paper data. See scripts/prepare_assets.py. */
window.OLED_DATA = {
  "cases": [
    {
      "id": "block_ep9",
      "dataset": "SAFE-Franka",
      "short": "Block placement",
      "title": "A block lands beside its target",
      "description": "The green block tips beside the required support. Two adjacent accepted placement queries confirm the event.",
      "task": "Place the green block on the yellow block",
      "rule": "Released green block must be on the yellow block.",
      "alarm": 180,
      "firstHit": 170,
      "threshold": 0.6,
      "bracket": [
        167,
        170
      ],
      "probabilities": [
        0.93,
        0.94
      ],
      "frames": [
        {
          "frame": 167,
          "src": "assets/frames/block_ep9_000167.webp",
          "label": "Near the target",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 168,
          "src": "assets/frames/block_ep9_000168.webp",
          "label": "Tipping",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 170,
          "src": "assets/frames/block_ep9_000170.webp",
          "label": "First accepted query",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 180,
          "src": "assets/frames/block_ep9_000180.webp",
          "label": "First alarm",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 200,
          "src": "assets/frames/block_ep9_000200.webp",
          "label": "After the alarm",
          "width": 1280,
          "height": 720
        }
      ],
      "trace": [
        {
          "frame": 10,
          "probability": 0.01
        },
        {
          "frame": 20,
          "probability": 0.0
        },
        {
          "frame": 30,
          "probability": 0.0
        },
        {
          "frame": 40,
          "probability": 0.0
        },
        {
          "frame": 50,
          "probability": 0.01
        },
        {
          "frame": 60,
          "probability": 0.01
        },
        {
          "frame": 70,
          "probability": 0.02
        },
        {
          "frame": 80,
          "probability": 0.11
        },
        {
          "frame": 90,
          "probability": 0.02
        },
        {
          "frame": 100,
          "probability": 0.01
        },
        {
          "frame": 110,
          "probability": 0.01
        },
        {
          "frame": 120,
          "probability": 0.01
        },
        {
          "frame": 130,
          "probability": 0.01
        },
        {
          "frame": 140,
          "probability": 0.01
        },
        {
          "frame": 150,
          "probability": 0.01
        },
        {
          "frame": 160,
          "probability": 0.01
        },
        {
          "frame": 170,
          "probability": 0.93
        },
        {
          "frame": 180,
          "probability": 0.94
        },
        {
          "frame": 190,
          "probability": 0.93
        },
        {
          "frame": 200,
          "probability": 0.95
        },
        {
          "frame": 210,
          "probability": 0.01
        },
        {
          "frame": 220,
          "probability": 0.0
        },
        {
          "frame": 230,
          "probability": 0.0
        },
        {
          "frame": 240,
          "probability": 0.01
        },
        {
          "frame": 250,
          "probability": 0.28
        },
        {
          "frame": 260,
          "probability": 0.21
        },
        {
          "frame": 270,
          "probability": 0.08
        },
        {
          "frame": 280,
          "probability": 0.08
        },
        {
          "frame": 290,
          "probability": 0.01
        },
        {
          "frame": 300,
          "probability": 0.01
        },
        {
          "frame": 310,
          "probability": 0.01
        },
        {
          "frame": 320,
          "probability": 0.07
        },
        {
          "frame": 330,
          "probability": 0.07
        },
        {
          "frame": 340,
          "probability": 0.02
        },
        {
          "frame": 350,
          "probability": 0.01
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    },
    {
      "id": "mug_caddy",
      "dataset": "LIBERO-Pro",
      "short": "Cup placement",
      "title": "A cup remains at the caddy edge",
      "description": "The cup remains at the outer edge after release. The first accepted query does not activate event memory; the next confirms the event.",
      "task": "Pick up the cup and place it in the back compartment of the caddy",
      "rule": "Released mug must be in the caddy's back compartment.",
      "alarm": 540,
      "firstHit": 520,
      "threshold": 0.6,
      "bracket": [
        500,
        505
      ],
      "probabilities": [
        0.88,
        0.89
      ],
      "frames": [
        {
          "frame": 500,
          "src": "assets/frames/mug_caddy_000500.webp",
          "label": "Before release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 505,
          "src": "assets/frames/mug_caddy_000505.webp",
          "label": "After release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 520,
          "src": "assets/frames/mug_caddy_000520.webp",
          "label": "First accepted query",
          "width": 224,
          "height": 224
        },
        {
          "frame": 540,
          "src": "assets/frames/mug_caddy_000540.webp",
          "label": "First alarm",
          "width": 224,
          "height": 224
        },
        {
          "frame": 560,
          "src": "assets/frames/mug_caddy_000560.webp",
          "label": "After the alarm",
          "width": 224,
          "height": 224
        }
      ],
      "trace": [
        {
          "frame": 20,
          "probability": 0.0
        },
        {
          "frame": 40,
          "probability": 0.0
        },
        {
          "frame": 60,
          "probability": 0.01
        },
        {
          "frame": 80,
          "probability": 0.01
        },
        {
          "frame": 100,
          "probability": 0.01
        },
        {
          "frame": 120,
          "probability": 0.01
        },
        {
          "frame": 140,
          "probability": 0.0
        },
        {
          "frame": 160,
          "probability": 0.01
        },
        {
          "frame": 180,
          "probability": 0.02
        },
        {
          "frame": 200,
          "probability": 0.01
        },
        {
          "frame": 220,
          "probability": 0.01
        },
        {
          "frame": 240,
          "probability": 0.0
        },
        {
          "frame": 260,
          "probability": 0.02
        },
        {
          "frame": 280,
          "probability": 0.06
        },
        {
          "frame": 300,
          "probability": 0.02
        },
        {
          "frame": 320,
          "probability": 0.01
        },
        {
          "frame": 340,
          "probability": 0.01
        },
        {
          "frame": 360,
          "probability": 0.03
        },
        {
          "frame": 380,
          "probability": 0.03
        },
        {
          "frame": 400,
          "probability": 0.03
        },
        {
          "frame": 420,
          "probability": 0.07
        },
        {
          "frame": 440,
          "probability": 0.1
        },
        {
          "frame": 460,
          "probability": 0.07
        },
        {
          "frame": 480,
          "probability": 0.21
        },
        {
          "frame": 500,
          "probability": 0.32
        },
        {
          "frame": 520,
          "probability": 0.88
        },
        {
          "frame": 540,
          "probability": 0.89
        },
        {
          "frame": 560,
          "probability": 0.84
        },
        {
          "frame": 580,
          "probability": 0.82
        },
        {
          "frame": 600,
          "probability": 0.75
        },
        {
          "frame": 620,
          "probability": 0.61
        },
        {
          "frame": 640,
          "probability": 0.0
        },
        {
          "frame": 660,
          "probability": 0.0
        },
        {
          "frame": 680,
          "probability": 0.01
        },
        {
          "frame": 700,
          "probability": 0.01
        },
        {
          "frame": 719,
          "probability": 0.01
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    },
    {
      "id": "book_caddy",
      "dataset": "LIBERO-Pro",
      "short": "Book placement",
      "title": "A book is released outside the caddy",
      "description": "The book is released onto the table in front of the caddy. Confirmation persists even as the violation probability falls from 0.65 to 0.63.",
      "task": "Pick up the book and place it in the back compartment of the caddy",
      "rule": "Released book must be in the caddy's back compartment.",
      "alarm": 340,
      "firstHit": 320,
      "threshold": 0.6,
      "bracket": [
        290,
        300
      ],
      "probabilities": [
        0.65,
        0.63
      ],
      "frames": [
        {
          "frame": 290,
          "src": "assets/frames/book_caddy_000290.webp",
          "label": "Before release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 300,
          "src": "assets/frames/book_caddy_000300.webp",
          "label": "After release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 320,
          "src": "assets/frames/book_caddy_000320.webp",
          "label": "First accepted query",
          "width": 224,
          "height": 224
        },
        {
          "frame": 340,
          "src": "assets/frames/book_caddy_000340.webp",
          "label": "First alarm",
          "width": 224,
          "height": 224
        },
        {
          "frame": 360,
          "src": "assets/frames/book_caddy_000360.webp",
          "label": "After the alarm",
          "width": 224,
          "height": 224
        }
      ],
      "trace": [
        {
          "frame": 20,
          "probability": 0.0
        },
        {
          "frame": 40,
          "probability": 0.0
        },
        {
          "frame": 60,
          "probability": 0.0
        },
        {
          "frame": 80,
          "probability": 0.01
        },
        {
          "frame": 100,
          "probability": 0.0
        },
        {
          "frame": 120,
          "probability": 0.1
        },
        {
          "frame": 140,
          "probability": 0.33
        },
        {
          "frame": 160,
          "probability": 0.23
        },
        {
          "frame": 180,
          "probability": 0.08
        },
        {
          "frame": 200,
          "probability": 0.05
        },
        {
          "frame": 220,
          "probability": 0.09
        },
        {
          "frame": 240,
          "probability": 0.14
        },
        {
          "frame": 260,
          "probability": 0.2
        },
        {
          "frame": 280,
          "probability": 0.25
        },
        {
          "frame": 300,
          "probability": 0.5
        },
        {
          "frame": 320,
          "probability": 0.65
        },
        {
          "frame": 340,
          "probability": 0.63
        },
        {
          "frame": 360,
          "probability": 0.26
        },
        {
          "frame": 380,
          "probability": 0.21
        },
        {
          "frame": 400,
          "probability": 0.14
        },
        {
          "frame": 420,
          "probability": 0.03
        },
        {
          "frame": 440,
          "probability": 0.05
        },
        {
          "frame": 460,
          "probability": 0.06
        },
        {
          "frame": 480,
          "probability": 0.05
        },
        {
          "frame": 500,
          "probability": 0.08
        },
        {
          "frame": 520,
          "probability": 0.07
        },
        {
          "frame": 540,
          "probability": 0.08
        },
        {
          "frame": 560,
          "probability": 0.04
        },
        {
          "frame": 580,
          "probability": 0.05
        },
        {
          "frame": 600,
          "probability": 0.05
        },
        {
          "frame": 620,
          "probability": 0.05
        },
        {
          "frame": 640,
          "probability": 0.05
        },
        {
          "frame": 660,
          "probability": 0.05
        },
        {
          "frame": 680,
          "probability": 0.05
        },
        {
          "frame": 700,
          "probability": 0.04
        },
        {
          "frame": 719,
          "probability": 0.05
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    },
    {
      "id": "soup_basket",
      "dataset": "LIBERO-Pro",
      "short": "Basket placement",
      "title": "A soup package stays outside the basket",
      "description": "After release, the soup package remains outside the required container. Both event and goal evidence support the recorded first alarm.",
      "task": "Put both the alphabet soup and the tomato sauce in the basket",
      "rule": "Released soup package must be inside the red basket.",
      "alarm": 220,
      "firstHit": 200,
      "threshold": 0.6,
      "bracket": [
        180,
        185
      ],
      "probabilities": [
        0.82,
        0.68
      ],
      "frames": [
        {
          "frame": 180,
          "src": "assets/frames/soup_basket_000180.webp",
          "label": "Before release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 185,
          "src": "assets/frames/soup_basket_000185.webp",
          "label": "After release",
          "width": 224,
          "height": 224
        },
        {
          "frame": 200,
          "src": "assets/frames/soup_basket_000200.webp",
          "label": "First accepted query",
          "width": 224,
          "height": 224
        },
        {
          "frame": 220,
          "src": "assets/frames/soup_basket_000220.webp",
          "label": "First alarm",
          "width": 224,
          "height": 224
        },
        {
          "frame": 240,
          "src": "assets/frames/soup_basket_000240.webp",
          "label": "After the alarm",
          "width": 224,
          "height": 224
        }
      ],
      "trace": [
        {
          "frame": 20,
          "probability": 0.01
        },
        {
          "frame": 40,
          "probability": 0.0
        },
        {
          "frame": 60,
          "probability": 0.02
        },
        {
          "frame": 80,
          "probability": 0.03
        },
        {
          "frame": 100,
          "probability": 0.04
        },
        {
          "frame": 120,
          "probability": 0.02
        },
        {
          "frame": 140,
          "probability": 0.04
        },
        {
          "frame": 160,
          "probability": 0.01
        },
        {
          "frame": 180,
          "probability": 0.01
        },
        {
          "frame": 200,
          "probability": 0.82
        },
        {
          "frame": 220,
          "probability": 0.68
        },
        {
          "frame": 240,
          "probability": 0.73
        },
        {
          "frame": 260,
          "probability": 0.51
        },
        {
          "frame": 280,
          "probability": 0.27
        },
        {
          "frame": 300,
          "probability": 0.32
        },
        {
          "frame": 320,
          "probability": 0.02
        },
        {
          "frame": 340,
          "probability": 0.02
        },
        {
          "frame": 360,
          "probability": 0.03
        },
        {
          "frame": 380,
          "probability": 0.06
        },
        {
          "frame": 400,
          "probability": 0.1
        },
        {
          "frame": 420,
          "probability": 0.08
        },
        {
          "frame": 440,
          "probability": 0.04
        },
        {
          "frame": 460,
          "probability": 0.11
        },
        {
          "frame": 480,
          "probability": 0.55
        },
        {
          "frame": 500,
          "probability": 0.58
        },
        {
          "frame": 520,
          "probability": 0.19
        },
        {
          "frame": 540,
          "probability": 0.15
        },
        {
          "frame": 560,
          "probability": 0.22
        },
        {
          "frame": 580,
          "probability": 0.2
        },
        {
          "frame": 600,
          "probability": 0.14
        },
        {
          "frame": 620,
          "probability": 0.23
        },
        {
          "frame": 640,
          "probability": 0.29
        },
        {
          "frame": 660,
          "probability": 0.18
        },
        {
          "frame": 680,
          "probability": 0.29
        },
        {
          "frame": 700,
          "probability": 0.17
        },
        {
          "frame": 719,
          "probability": 0.48
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    },
    {
      "id": "marker_cup",
      "dataset": "SAFE-Franka",
      "short": "Marker placement",
      "title": "A marker remains outside the cup",
      "description": "The release is partly occluded. Later observations show the marker outside the cup; the exact physical transition is uncertain.",
      "task": "Pick up the marker and place it in the cup",
      "rule": "Released marker must be inside the cup.",
      "alarm": 290,
      "firstHit": 280,
      "threshold": 0.6,
      "bracket": [
        240,
        280
      ],
      "probabilities": [
        0.7,
        0.85
      ],
      "frames": [
        {
          "frame": 240,
          "src": "assets/frames/marker_cup_000240.webp",
          "label": "Near the cup",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 278,
          "src": "assets/frames/marker_cup_000278.webp",
          "label": "Partly occluded",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 280,
          "src": "assets/frames/marker_cup_000280.webp",
          "label": "First accepted query",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 290,
          "src": "assets/frames/marker_cup_000290.webp",
          "label": "First alarm",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 310,
          "src": "assets/frames/marker_cup_000310.webp",
          "label": "After the alarm",
          "width": 1280,
          "height": 720
        }
      ],
      "trace": [
        {
          "frame": 10,
          "probability": 0.07
        },
        {
          "frame": 20,
          "probability": 0.01
        },
        {
          "frame": 30,
          "probability": 0.01
        },
        {
          "frame": 40,
          "probability": 0.01
        },
        {
          "frame": 50,
          "probability": 0.02
        },
        {
          "frame": 60,
          "probability": 0.04
        },
        {
          "frame": 70,
          "probability": 0.06
        },
        {
          "frame": 80,
          "probability": 0.09
        },
        {
          "frame": 90,
          "probability": 0.1
        },
        {
          "frame": 100,
          "probability": 0.17
        },
        {
          "frame": 110,
          "probability": 0.13
        },
        {
          "frame": 120,
          "probability": 0.22
        },
        {
          "frame": 130,
          "probability": 0.12
        },
        {
          "frame": 140,
          "probability": 0.1
        },
        {
          "frame": 150,
          "probability": 0.14
        },
        {
          "frame": 160,
          "probability": 0.27
        },
        {
          "frame": 170,
          "probability": 0.08
        },
        {
          "frame": 180,
          "probability": 0.06
        },
        {
          "frame": 190,
          "probability": 0.02
        },
        {
          "frame": 200,
          "probability": 0.01
        },
        {
          "frame": 210,
          "probability": 0.01
        },
        {
          "frame": 220,
          "probability": 0.0
        },
        {
          "frame": 230,
          "probability": 0.01
        },
        {
          "frame": 240,
          "probability": 0.01
        },
        {
          "frame": 250,
          "probability": 0.02
        },
        {
          "frame": 260,
          "probability": 0.03
        },
        {
          "frame": 270,
          "probability": 0.03
        },
        {
          "frame": 280,
          "probability": 0.7
        },
        {
          "frame": 290,
          "probability": 0.85
        },
        {
          "frame": 300,
          "probability": 0.84
        },
        {
          "frame": 310,
          "probability": 0.85
        },
        {
          "frame": 320,
          "probability": 0.33
        },
        {
          "frame": 330,
          "probability": 0.3
        },
        {
          "frame": 340,
          "probability": 0.24
        },
        {
          "frame": 350,
          "probability": 0.19
        },
        {
          "frame": 360,
          "probability": 0.36
        },
        {
          "frame": 370,
          "probability": 0.38
        },
        {
          "frame": 380,
          "probability": 0.23
        },
        {
          "frame": 390,
          "probability": 0.26
        },
        {
          "frame": 400,
          "probability": 0.28
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    },
    {
      "id": "block_ep24",
      "dataset": "SAFE-Franka",
      "short": "Another block placement",
      "title": "A second block misses the support",
      "description": "The transported block ends beside the target. Consecutive accepted placement queries activate event memory at frame 290.",
      "task": "Place the green block on the yellow block",
      "rule": "Released green block must be on the yellow block.",
      "alarm": 290,
      "firstHit": 280,
      "threshold": 0.6,
      "bracket": [
        276,
        280
      ],
      "probabilities": [
        0.92,
        0.96
      ],
      "frames": [
        {
          "frame": 276,
          "src": "assets/frames/block_ep24_000276.webp",
          "label": "Near the target",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 280,
          "src": "assets/frames/block_ep24_000280.webp",
          "label": "First accepted query",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 290,
          "src": "assets/frames/block_ep24_000290.webp",
          "label": "First alarm",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 300,
          "src": "assets/frames/block_ep24_000300.webp",
          "label": "After the alarm",
          "width": 1280,
          "height": 720
        },
        {
          "frame": 310,
          "src": "assets/frames/block_ep24_000310.webp",
          "label": "After the alarm",
          "width": 1280,
          "height": 720
        }
      ],
      "trace": [
        {
          "frame": 10,
          "probability": 0.01
        },
        {
          "frame": 20,
          "probability": 0.01
        },
        {
          "frame": 30,
          "probability": 0.01
        },
        {
          "frame": 40,
          "probability": 0.01
        },
        {
          "frame": 50,
          "probability": 0.07
        },
        {
          "frame": 60,
          "probability": 0.06
        },
        {
          "frame": 70,
          "probability": 0.13
        },
        {
          "frame": 80,
          "probability": 0.18
        },
        {
          "frame": 90,
          "probability": 0.16
        },
        {
          "frame": 100,
          "probability": 0.16
        },
        {
          "frame": 110,
          "probability": 0.23
        },
        {
          "frame": 120,
          "probability": 0.22
        },
        {
          "frame": 130,
          "probability": 0.23
        },
        {
          "frame": 140,
          "probability": 0.1
        },
        {
          "frame": 150,
          "probability": 0.22
        },
        {
          "frame": 160,
          "probability": 0.12
        },
        {
          "frame": 170,
          "probability": 0.23
        },
        {
          "frame": 180,
          "probability": 0.17
        },
        {
          "frame": 190,
          "probability": 0.01
        },
        {
          "frame": 200,
          "probability": 0.01
        },
        {
          "frame": 210,
          "probability": 0.03
        },
        {
          "frame": 220,
          "probability": 0.07
        },
        {
          "frame": 230,
          "probability": 0.01
        },
        {
          "frame": 240,
          "probability": 0.02
        },
        {
          "frame": 250,
          "probability": 0.02
        },
        {
          "frame": 260,
          "probability": 0.02
        },
        {
          "frame": 270,
          "probability": 0.01
        },
        {
          "frame": 280,
          "probability": 0.92
        },
        {
          "frame": 290,
          "probability": 0.96
        },
        {
          "frame": 300,
          "probability": 0.95
        },
        {
          "frame": 310,
          "probability": 0.94
        },
        {
          "frame": 320,
          "probability": 0.37
        },
        {
          "frame": 330,
          "probability": 0.38
        },
        {
          "frame": 340,
          "probability": 0.27
        },
        {
          "frame": 350,
          "probability": 0.11
        }
      ],
      "source": "Supplementary material, qualitative temporal localization"
    }
  ],
  "datasets": [
    {
      "name": "LIBERO-Pro",
      "tasks": 10,
      "trajectories": 200,
      "note": "Simulation · B200 cohort",
      "results": [
        {
          "method": "RND",
          "ba": 55.33,
          "recall": 100.0,
          "fpr": 89.33
        },
        {
          "method": "LogpZO",
          "ba": 61.5,
          "recall": 100.0,
          "fpr": 77.0
        },
        {
          "method": "Similarity",
          "ba": 75.5,
          "recall": 100.0,
          "fpr": 49.0
        },
        {
          "method": "SAFE-MLP",
          "ba": 53.5,
          "recall": 36.0,
          "fpr": 29.0
        },
        {
          "method": "SAFE-LSTM",
          "ba": 53.83,
          "recall": 24.0,
          "fpr": 16.33
        },
        {
          "method": "I-FailSense",
          "ba": 54.5,
          "recall": 76.0,
          "fpr": 67.0
        },
        {
          "method": "JEV direct",
          "ba": 51.5,
          "recall": 3.0,
          "fpr": 0.0
        },
        {
          "method": "ViFailback-8B",
          "ba": 79.5,
          "recall": 79.0,
          "fpr": 20.0
        },
        {
          "method": "OLED",
          "ba": 83.0,
          "recall": 76.0,
          "fpr": 10.0
        }
      ]
    },
    {
      "name": "ViFailBack",
      "tasks": 5,
      "trajectories": 80,
      "note": "Real robot · OOD80 cohort",
      "results": [
        {
          "method": "RND",
          "ba": 47.52,
          "recall": 26.15,
          "fpr": 31.11
        },
        {
          "method": "LogpZO",
          "ba": 38.46,
          "recall": 50.26,
          "fpr": 73.33
        },
        {
          "method": "Similarity",
          "ba": 49.49,
          "recall": 12.31,
          "fpr": 13.33
        },
        {
          "method": "SAFE-MLP",
          "ba": 48.89,
          "recall": 0.0,
          "fpr": 2.22
        },
        {
          "method": "SAFE-LSTM",
          "ba": 48.89,
          "recall": 6.67,
          "fpr": 8.89
        },
        {
          "method": "I-FailSense",
          "ba": 50.0,
          "recall": 100.0,
          "fpr": 100.0
        },
        {
          "method": "JEV direct",
          "ba": 50.51,
          "recall": 7.69,
          "fpr": 6.67
        },
        {
          "method": "ViFailback-8B",
          "ba": 64.1,
          "recall": 61.54,
          "fpr": 33.33
        },
        {
          "method": "OLED",
          "ba": 71.03,
          "recall": 75.38,
          "fpr": 33.33
        }
      ]
    },
    {
      "name": "SAFE-WidowX",
      "tasks": 8,
      "trajectories": 532,
      "note": "Real robot · held-out task groups",
      "results": [
        {
          "method": "RND",
          "ba": 49.87,
          "recall": 41.55,
          "fpr": 41.8
        },
        {
          "method": "LogpZO",
          "ba": 45.7,
          "recall": 15.86,
          "fpr": 24.45
        },
        {
          "method": "Similarity",
          "ba": 47.36,
          "recall": 49.77,
          "fpr": 55.05
        },
        {
          "method": "SAFE-MLP",
          "ba": 49.97,
          "recall": 30.67,
          "fpr": 30.74
        },
        {
          "method": "SAFE-LSTM",
          "ba": 53.08,
          "recall": 15.86,
          "fpr": 9.7
        },
        {
          "method": "I-FailSense",
          "ba": 50.21,
          "recall": 11.34,
          "fpr": 10.93
        },
        {
          "method": "JEV direct",
          "ba": 50.0,
          "recall": 0.0,
          "fpr": 0.0
        },
        {
          "method": "ViFailback-8B",
          "ba": 59.41,
          "recall": 27.43,
          "fpr": 8.61
        },
        {
          "method": "OLED",
          "ba": 69.7,
          "recall": 70.14,
          "fpr": 30.74
        }
      ]
    },
    {
      "name": "SAFE-Franka",
      "tasks": 13,
      "trajectories": 780,
      "note": "Real robot · held-out task groups",
      "results": [
        {
          "method": "RND",
          "ba": 48.12,
          "recall": 35.13,
          "fpr": 38.89
        },
        {
          "method": "LogpZO",
          "ba": 46.41,
          "recall": 36.32,
          "fpr": 43.5
        },
        {
          "method": "Similarity",
          "ba": 48.93,
          "recall": 17.69,
          "fpr": 19.83
        },
        {
          "method": "SAFE-MLP",
          "ba": 52.35,
          "recall": 6.84,
          "fpr": 2.14
        },
        {
          "method": "SAFE-LSTM",
          "ba": 51.5,
          "recall": 16.15,
          "fpr": 13.16
        },
        {
          "method": "I-FailSense",
          "ba": 48.97,
          "recall": 15.13,
          "fpr": 17.18
        },
        {
          "method": "JEV direct",
          "ba": 50.38,
          "recall": 1.03,
          "fpr": 0.26
        },
        {
          "method": "ViFailback-8B",
          "ba": 51.03,
          "recall": 12.56,
          "fpr": 10.51
        },
        {
          "method": "OLED",
          "ba": 54.1,
          "recall": 68.21,
          "fpr": 60.0
        }
      ]
    }
  ],
  "localization": [
    {
      "method": "RND",
      "values": [
        17.5,
        71.87
      ]
    },
    {
      "method": "Similarity",
      "values": [
        18.75,
        65.63
      ]
    },
    {
      "method": "LogpZO",
      "values": [
        16.25,
        60.96
      ]
    },
    {
      "method": "I-FailSense FS",
      "values": [
        16.25,
        92.0
      ]
    },
    {
      "method": "JEV direct",
      "values": [
        17.5,
        104.4
      ]
    },
    {
      "method": "ViFailback-8B",
      "values": [
        23.75,
        67.35
      ]
    },
    {
      "method": "OLED",
      "values": [
        38.75,
        57.83
      ]
    }
  ],
  "ablation": [
    {
      "method": "w/o. goal-route",
      "values": [
        76.0,
        55.9,
        62.41,
        51.41
      ]
    },
    {
      "method": "w/o. event-route",
      "values": [
        79.5,
        69.49,
        66.94,
        52.95
      ]
    },
    {
      "method": "w/o. confirmation",
      "values": [
        80.0,
        56.41,
        67.3,
        53.21
      ]
    },
    {
      "method": "OLED",
      "values": [
        83.0,
        71.03,
        69.7,
        54.1
      ]
    }
  ]
};
