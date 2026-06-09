import math

#Завдання 1
x = 0
x_end = 2
dx = 0.4
print(f"{'x':>6}) | {'y':>12}")
print("-" * 20)

while x <= x_end + 1e-9:
    z = (x**3 + 2 * x / math.cos((3)) * math.sqrt(x) + 1)
    print(f"{x:6.2f} | {z:10.4f}")
    x += dx


