# https://submit.cs50.io/users/sahilmor/cs50/problems/2022/python/faces

def main():
    inp = input("Enter text : ")
    convert(inp)

def convert(txt):
    txt = txt.replace(":)", "🙂")
    txt = txt.replace(":(", "🙁")
    print(txt)

main()
