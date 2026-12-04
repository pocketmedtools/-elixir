# Independent reference, ported line by line from InsightRX/clinPK (R) and A2-ai/scicalc.
import json, random
def cr2021(sex, scr, age):  # clinPK egfr_ckd_epi_as_2021 (ifelse form)
    a1 = -0.241 if sex=="female" else -0.302
    K = 0.7 if sex=="female" else 0.9
    f = 1.012 if sex=="female" else 1
    return 142 * ((scr/K) ** (a1 if scr < K else -1.200)) * 0.9938**age * f
def crcys2021(sex, scr, cys, age):  # scicalc branch form
    fem = sex=="female"; k = 0.7 if fem else 0.9; al = -0.219 if fem else -0.144
    r = scr/k; c = cys/0.8
    t1 = r**al if r < 1 else 1; t2 = r**-0.544 if r > 1 else 1
    t3 = c**-0.323 if c < 1 else 1; t4 = c**-0.778 if c > 1 else 1
    return 135*t1*t2*t3*t4*0.9961**age*(0.963 if fem else 1)
def cys2012(sex, cys, age):  # clinPK calc_egfr_cystatin
    return 133*min(cys/0.8,1)**-0.499*max(cys/0.8,1)**-1.328*0.996**age*(0.932 if sex=="female" else 1)
def cg(sex, age, scr, w):  # clinPK egfr_cockcroft_gault
    return (0.85 if sex=="female" else 1)*(140-age)/scr*(w/72)
def schw(h, scr): return 0.413*h/scr
random.seed(20261204)
cases=[]
for i in range(5000):
    sex=random.choice(["female","male"]); age=random.choice([18,19,20,random.uniform(18,100),random.randint(18,110)])
    scr=random.choice([random.uniform(0.2,15), random.uniform(0.5,1.5), 0.7, 0.9, 0.69999, 0.90001])
    cys=random.choice([random.uniform(0.3,8), 0.8, 0.79999, 0.80001, random.uniform(0.6,1.4)])
    w=random.uniform(30,180); h=random.uniform(60,200)
    cases.append(dict(sex=sex,age=age,scr=scr,cys=cys,w=w,h=h,
      cr=cr2021(sex,scr,age), crcys=crcys2021(sex,scr,cys,age), c12=cys2012(sex,cys,age), cg=cg(sex,age,scr,w), sch=schw(h,scr)))
json.dump(cases, open(__import__("os").path.join(__import__("os").path.dirname(__file__),"cases.json"),"w"))
print(len(cases))
