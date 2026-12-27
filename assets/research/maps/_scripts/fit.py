import json,math,sys
sys.path.insert(0,'/private/tmp/claude-501/s/231696532773/scratchpad/gis')
def solve(A,b):
    n=len(A[0]); M=[[sum(A[k][i]*A[k][j] for k in range(len(A))) for j in range(n)]+[sum(A[k][i]*b[k] for k in range(len(A)))] for i in range(n)]
    for i in range(n):
        p=max(range(i,n),key=lambda r:abs(M[r][i])); M[i],M[p]=M[p],M[i]
        for r in range(n):
            if r!=i:
                f=M[r][i]/M[i][i]; M[r]=[a-f*c for a,c in zip(M[r],M[i])]
    return [M[i][n]/M[i][i] for i in range(n)]
def fit(pts,w,h,name=''):
    A=[[x,y,1] for x,y,_,_ in pts]
    a=solve(A,[p[2] for p in pts]); b=solve(A,[p[3] for p in pts])
    f=lambda x,y:(a[0]*x+a[1]*y+a[2], b[0]*x+b[1]*y+b[2])
    res=[math.hypot((f(x,y)[0]-lo)*88400,(f(x,y)[1]-la)*111000) for x,y,lo,la in pts]
    print(name,'residuals m',[round(r) for r in res],'m/px',round(math.hypot(a[0]*88400,b[0]*111000),2))
    return [[round(v,6) for v in f(*c)] for c in [(0,0),(w,0),(w,h),(0,h)]], f
