from django.shortcuts import redirect, render, get_object_or_404
from .models import Post, Comment
from .forms import CommentForm
# Create your views here.



# Create your views here.
def index(request):
    return render(request, 'blog/index.html')

def About(request):
    return render(request, 'blog/About.html')

def Product(request):
    return render(request, 'blog/Product.html')

def GetInTouch(request):
    return render(request, 'blog/GetInTouch.html')

def Category(request):
    return render(request, 'blog/Category.html')





# Create your views here.
def index(request):
    posts = Post.objects.all()
    return render(request, 'blog/index.html',{'posts': posts})

def blog_detail(request, post_id):
    posts = Post.objects.all()
    post = get_object_or_404(Post, pk=post_id)
    if request.method == 'POST':
        form = CommentForm(request.POST)

        if form.is_valid():
            comment = form.save(commit=False)
            comment.post = post
            comment.save()

            return redirect('blog_detail', post_id=post_id)
    else:
        form = CommentForm()
    return render(request, 'blog/blog_detail.html',{'post': post, 'form': form})



def Category(request):
    # 1. Fetch all posts from your database
    posts = Post.objects.all() 
    
    # 2. Pass the 'posts' variable into your category template context
    return render(request, 'blog/Category.html', {'posts': posts})


def delete_comment(request, comment_id):
    comment = get_object_or_404(Comment, pk=comment_id)
    post_id = comment.post.id
    comment.delete()
    return redirect('blog_detail', post_id=post_id)



def Product(request): # Or whatever your product view is named
    # 1. You MUST query the database here
    posts = Post.objects.all() 
    
    # 2. You MUST pass {'posts': posts} in the context dictionary
    return render(request, 'blog/product.html', {'posts': posts})


def product_single_view(request, product_id):
    # 1. Fetch the main individual product details (Keep this exactly as is)
    product = get_object_or_404(Post, pk=product_id)
    
    # 2. NEW QUERY: Fetch up to 4 similar items from the same category
    # .exclude(pk=product_id) ensures the current product isn't listed again
    similar_products = Post.objects.filter(category=product.category).exclude(pk=product_id)[:100]
    
    # 3. Pass BOTH variables to your template context dictionary
    context = {
        'product': product,
        'similar_products': similar_products  # Sent as a safe, isolated list
    }
    
    return render(request, 'blog/product_single.html', context)