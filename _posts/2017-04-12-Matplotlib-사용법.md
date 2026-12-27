---
layout: post
title: "Matplotlib 사용법"
author: "youngji"
date: '2017-04-12'
categories: 통계
permalink: "/2017/04/12/Matplotlib-사용법.html"
---
Matplotlib는 파이썬의 대표적인 시각화 패키지다. 기본 선 그래프부터 여러 그래프 배치, 3차원 그래프까지 자주 쓰는 기능을 정리했다.

## 기본 사용법

`plot`으로 그리고, 제목과 축 이름과 범례를 붙인 다음 `show`로 표시한다.

```python
import numpy as np
import matplotlib.pyplot as plt

x = [100, 200, 300, 400]
plt.plot(x, [10, 20, 30, 40], color='blue', label='첫 번째')
plt.plot(x, [40, 50, 60, 70], color='red', label='두 번째')
plt.xlabel('x축')
plt.ylabel('y축')
plt.title('선 그래프')
plt.legend()
plt.show()
```

![범례와 축 이름을 붙인 선 그래프]({{site.baseurl}}/figure/mpl-line.png)

### 한글 폰트

기본 폰트에는 한글이 없어서 글자가 네모로 나온다. 운영체제에 맞는 한글 폰트를 지정해야 한다.

```python
plt.rc('font', family='Malgun Gothic')   # 윈도우
# plt.rc('font', family='AppleGothic')   # 맥
# plt.rc('font', family='NanumGothic')   # 리눅스(별도 설치)
plt.rc('axes', unicode_minus=False)      # 음수 부호 깨짐 방지
```

한글 폰트를 지정한 뒤 축의 음수 부호가 네모로 바뀌는 경우가 많다. 마지막 줄이 이를 막아 준다.

## 선과 점의 모양

세 번째 인자로 색, 점, 선 모양을 한꺼번에 줄 수 있다. `r`, `g`, `b`는 색이고 `^`는 삼각형, `s`는 사각형, `o`는 원, `--`는 파선이다.

```python
t = np.arange(0, 5, 0.2)
plt.plot(t, t, 'r^')
plt.plot(t, t**2, 'bs')
plt.plot(t, t**3, 'go--')
plt.show()
```

![점과 선 모양의 예]({{site.baseurl}}/figure/mpl-style.png)

## 여러 그래프 배치하기

그림 전체를 Figure, 그 안의 그래프 하나하나를 Axes라고 한다. `subplots(행, 열)`은 둘을 한 번에 만든다.

```python
rng = np.random.default_rng(0)
fig, axes = plt.subplots(1, 3, figsize=(9, 3), sharey=True)
for ax, n in zip(axes, (100, 1000, 10000)):
    ax.hist(rng.normal(size=n), bins=30, density=True)
    ax.set_title(f'n = {n}')
fig.tight_layout()
plt.show()
```

![표본 수에 따른 정규분포 히스토그램]({{site.baseurl}}/figure/mpl-subplots.png)

`sharey=True`로 세로축을 맞추면 그래프끼리 바로 비교할 수 있다. `tight_layout`은 글자가 겹치지 않게 간격을 조정한다.

`plt.title`처럼 `plt`로 시작하는 함수는 마지막에 만든 그래프에 적용된다. 그래프가 여러 개라면 `ax.set_title`처럼 대상을 직접 지정하는 편이 실수가 적다.

## 3차원 그래프

`projection='3d'`를 지정하면 3차원 축이 만들어진다. 이변량 정규분포를 3차원 곡면과 등고선으로 나란히 그려 보자.

```python
import scipy.stats as st

xx = np.linspace(-5, 5, 100)
X, Y = np.meshgrid(xx, xx)
rv = st.multivariate_normal([0, 0], [[2, -1], [-1, 2]])
Z = rv.pdf(np.dstack([X, Y]))

fig = plt.figure(figsize=(9, 4))
ax1 = fig.add_subplot(1, 2, 1, projection='3d')
ax1.plot_surface(X, Y, Z, cmap='viridis')
ax2 = fig.add_subplot(1, 2, 2)
c = ax2.contourf(X, Y, Z, cmap='viridis')
fig.colorbar(c, ax=ax2)
plt.show()
```

![3차원 곡면과 등고선 그래프]({{site.baseurl}}/figure/mpl-3d.png)

3차원 곡면은 눈에 잘 띄지만 뒤쪽이 가려지고 값을 읽기 어렵다. 값을 비교하는 것이 목적이라면 등고선이 낫다.

## 저장하기

```python
fig.savefig('figure.png', dpi=150, bbox_inches='tight')
```

`show` 다음에 저장하면 빈 그림이 저장될 수 있으므로 `savefig`를 먼저 호출한다. 확대해도 깨지지 않는 그림이 필요하면 확장자를 `svg`나 `pdf`로 바꾸면 된다.
